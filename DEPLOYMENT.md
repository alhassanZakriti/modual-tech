# AWS Deployment Guide - Moduel Tech Website

Deze guide beschrijft hoe je de Moduel Tech website deploy naar AWS.

## 🎯 Deployment Opties

### Optie 1: AWS Amplify (Aanbevolen voor Next.js)

AWS Amplify biedt een eenvoudige manier om Next.js applicaties te deployen met automatische CI/CD.

#### Stappen:

1. **AWS Amplify Console openen:**
   - Ga naar AWS Amplify Console
   - Klik op "New app" → "Host web app"

2. **Repository connecten:**
   - Selecteer je Git provider (GitHub, GitLab, etc.)
   - Autoriseer AWS Amplify
   - Selecteer de repository en branch

3. **Build settings configureren:**
   ```yaml
   version: 1
   frontend:
     phases:
       preBuild:
         commands:
           - npm ci
       build:
         commands:
           - npm run build
     artifacts:
       baseDirectory: .next
       files:
         - '**/*'
     cache:
       paths:
         - node_modules/**/*
   ```

4. **Environment variabelen toevoegen:**
   - DATABASE_URL
   - NEXT_PUBLIC_APP_URL
   - NODE_ENV=production

5. **Deploy:**
   - Klik op "Save and deploy"
   - Amplify zal automatisch builden en deployen

### Optie 2: AWS ECS met Docker

Voor meer controle en schaalbaarheid.

#### Vereisten:
- Docker geïnstalleerd
- AWS CLI geconfigureerd
- ECR repository aangemaakt

#### Stappen:

1. **Docker image bouwen:**
   ```bash
   docker build -t modueltech .
   ```

2. **Tag image voor ECR:**
   ```bash
   docker tag modueltech:latest [AWS_ACCOUNT_ID].dkr.ecr.[REGION].amazonaws.com/modueltech:latest
   ```

3. **Login bij ECR:**
   ```bash
   aws ecr get-login-password --region [REGION] | docker login --username AWS --password-stdin [AWS_ACCOUNT_ID].dkr.ecr.[REGION].amazonaws.com
   ```

4. **Push naar ECR:**
   ```bash
   docker push [AWS_ACCOUNT_ID].dkr.ecr.[REGION].amazonaws.com/modueltech:latest
   ```

5. **ECS Task Definition maken:**
   Zie `ecs-task-definition.json`

6. **ECS Service configureren:**
   - Maak een ECS cluster
   - Configureer Load Balancer
   - Deploy service met task definition

### Optie 3: AWS EC2 met PM2

Voor traditionele server deployment.

#### Stappen:

1. **EC2 Instance lanceren:**
   - Ubuntu 22.04 LTS
   - t3.medium of hoger
   - Security group: open poort 80, 443, 22

2. **Connecteer met EC2:**
   ```bash
   ssh -i your-key.pem ubuntu@your-ec2-ip
   ```

3. **Installeer Node.js en PM2:**
   ```bash
   curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
   sudo apt-get install -y nodejs
   sudo npm install -g pm2
   ```

4. **Clone repository:**
   ```bash
   git clone [your-repo-url]
   cd modual-tech
   ```

5. **Installeer dependencies en build:**
   ```bash
   npm install
   npm run build
   ```

6. **Start met PM2:**
   ```bash
   pm2 start npm --name "modueltech" -- start
   pm2 save
   pm2 startup
   ```

7. **Configureer Nginx als reverse proxy:**
   ```bash
   sudo apt-get install nginx
   ```

   Nginx config (`/etc/nginx/sites-available/modueltech`):
   ```nginx
   server {
       listen 80;
       server_name modueltech.nl www.modueltech.nl;

       location / {
           proxy_pass http://localhost:3000;
           proxy_http_version 1.1;
           proxy_set_header Upgrade $http_upgrade;
           proxy_set_header Connection 'upgrade';
           proxy_set_header Host $host;
           proxy_cache_bypass $http_upgrade;
       }
   }
   ```

   ```bash
   sudo ln -s /etc/nginx/sites-available/modueltech /etc/nginx/sites-enabled/
   sudo nginx -t
   sudo systemctl restart nginx
   ```

8. **SSL met Let's Encrypt:**
   ```bash
   sudo apt-get install certbot python3-certbot-nginx
   sudo certbot --nginx -d modueltech.nl -d www.modueltech.nl
   ```

## 🗄️ Database Setup op AWS

### Optie 1: Amazon RDS (Aanbevolen)

1. **RDS PostgreSQL instance maken:**
   - Engine: PostgreSQL 15
   - Instance class: db.t3.micro (of hoger voor productie)
   - Storage: 20 GB SSD (auto-scaling enabled)
   - Enable automatic backups

2. **Security Group configureren:**
   - Allow inbound op poort 5432 vanaf je applicatie security group

3. **Database URL:**
   ```
   postgresql://username:password@your-rds-endpoint:5432/modueltech
   ```

4. **Run Prisma migrations:**
   ```bash
   DATABASE_URL="postgresql://..." npx prisma migrate deploy
   ```

### Optie 2: Amazon Aurora Serverless

Voor automatische scaling:

1. Aurora Serverless PostgreSQL cluster maken
2. Configureer min/max ACU capacity
3. Enable Data API voor serverless toegang
4. Gebruik dezelfde Prisma setup

## 🔒 Security Best Practices

### 1. Environment Variables

Gebruik AWS Systems Manager Parameter Store of Secrets Manager:

```bash
# Parameter Store
aws ssm put-parameter \
    --name "/modueltech/database-url" \
    --value "postgresql://..." \
    --type "SecureString"
```

### 2. IAM Roles

Maak een IAM role voor je applicatie met minimale permissions.

### 3. Security Groups

- Beperk toegang tot database alleen vanaf applicatie
- Allow alleen noodzakelijke inbound traffic
- Enable VPC voor extra isolatie

### 4. SSL/TLS

- Gebruik AWS Certificate Manager voor SSL certificaten
- Forceer HTTPS verkeer
- Enable HSTS headers (al geconfigureerd in next.config.js)

## 📊 Monitoring & Logging

### CloudWatch

1. **Application Logs:**
   ```bash
   # Installeer CloudWatch agent op EC2
   wget https://s3.amazonaws.com/amazoncloudwatch-agent/ubuntu/amd64/latest/amazon-cloudwatch-agent.deb
   sudo dpkg -i -E ./amazon-cloudwatch-agent.deb
   ```

2. **Custom Metrics:**
   - Request count
   - Response time
   - Error rate

3. **Alarms instellen:**
   - High CPU usage
   - Memory threshold
   - Error rate spike

### Application Monitoring

Integreer AWS X-Ray voor distributed tracing:

```bash
npm install aws-xray-sdk
```

## 🚀 CI/CD Pipeline

### GitHub Actions voorbeeld:

```yaml
name: Deploy to AWS

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      
      - name: Configure AWS credentials
        uses: aws-actions/configure-aws-credentials@v1
        with:
          aws-access-key-id: ${{ secrets.AWS_ACCESS_KEY_ID }}
          aws-secret-access-key: ${{ secrets.AWS_SECRET_ACCESS_KEY }}
          aws-region: eu-west-1
      
      - name: Build and push Docker image
        run: |
          docker build -t modueltech .
          aws ecr get-login-password --region eu-west-1 | docker login --username AWS --password-stdin ${{ secrets.ECR_REGISTRY }}
          docker tag modueltech:latest ${{ secrets.ECR_REGISTRY }}/modueltech:latest
          docker push ${{ secrets.ECR_REGISTRY }}/modueltech:latest
      
      - name: Deploy to ECS
        run: |
          aws ecs update-service --cluster modueltech-cluster --service modueltech-service --force-new-deployment
```

## 💰 Cost Optimization

1. **Right-sizing:**
   - Start met kleinere instances
   - Monitor en scale based on demand

2. **Reserved Instances:**
   - 1-3 jaar commitments voor savings

3. **Auto Scaling:**
   - Configure based on CPU/Memory metrics
   - Verminder kosten tijdens laag gebruik

4. **RDS:**
   - Enable storage auto-scaling
   - Use Aurora Serverless voor variabele workloads

## 🔄 Backup & Disaster Recovery

1. **Database Backups:**
   - RDS automated backups (retain 7-35 dagen)
   - Manual snapshots voor belangrijke milestones

2. **Application Backups:**
   - Code in Git repository
   - Environment variabelen in Parameter Store
   - Infrastructure as Code (Terraform/CloudFormation)

3. **Disaster Recovery Plan:**
   - Multi-AZ deployment voor RDS
   - Cross-region replication voor kritieke data
   - Regular backup restore testing

## 📞 Troubleshooting

### Database Connection Issues
```bash
# Test database connectivity
psql -h your-rds-endpoint -U username -d modueltech
```

### Application Logs
```bash
# PM2 logs
pm2 logs modueltech

# CloudWatch logs
aws logs tail /aws/elasticbeanstalk/modueltech --follow
```

### Performance Issues
- Check CloudWatch metrics
- Enable Next.js profiling
- Use AWS X-Ray voor request tracing

---

**Support:** Voor vragen over deployment, neem contact op met het development team.
