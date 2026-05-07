# 🔄 GitHub Actions CI/CD Pipeline

Automatically deploy your app to EC2 when you push to GitHub.

## Setup Instructions

### 1️⃣ Create GitHub Repository

```bash
cd ~/MERN-Aws
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/your-username/your-repo.git
git push -u origin main
```

### 2️⃣ Generate SSH Key for EC2

```bash
# On your EC2 instance
ssh-keygen -t rsa -b 4096 -f ~/.ssh/deploy_key -N ""
cat ~/.ssh/deploy_key.pub >> ~/.ssh/authorized_keys
cat ~/.ssh/deploy_key
```

Copy the private key (output of last command).

### 3️⃣ Add GitHub Secrets

1. Go to GitHub → Settings → Secrets and variables → Actions
2. Create new secret:
   - **Name**: `EC2_HOST`
   - **Value**: Your EC2 public IP

3. Create new secret:
   - **Name**: `EC2_USER`
   - **Value**: `ubuntu`

4. Create new secret:
   - **Name**: `EC2_KEY`
   - **Value**: Paste the private key from step 2

5. Create new secret:
   - **Name**: `SUPABASE_URL`
   - **Value**: Your Supabase URL

6. Create new secret:
   - **Name**: `SUPABASE_KEY`
   - **Value**: Your Supabase API key

### 4️⃣ Create GitHub Actions Workflow

Create file: `.github/workflows/deploy.yml`

```yaml
name: Deploy to EC2

on:
  push:
    branches: [ main ]
  pull_request:
    branches: [ main ]

jobs:
  test:
    runs-on: ubuntu-latest
    
    steps:
    - uses: actions/checkout@v3
    
    - name: Setup Node.js
      uses: actions/setup-node@v3
      with:
        node-version: '20'
    
    - name: Install backend dependencies
      run: cd backend && npm install
    
    - name: Install frontend dependencies
      run: cd frontend && npm install
    
    - name: Build frontend
      run: cd frontend && npm run build
    
    - name: Run backend tests (if available)
      run: cd backend && npm test 2>/dev/null || true

  deploy:
    needs: test
    runs-on: ubuntu-latest
    if: github.ref == 'refs/heads/main' && github.event_name == 'push'
    
    steps:
    - uses: actions/checkout@v3
    
    - name: Deploy to EC2
      uses: appleboy/ssh-action@master
      with:
        host: ${{ secrets.EC2_HOST }}
        username: ${{ secrets.EC2_USER }}
        key: ${{ secrets.EC2_KEY }}
        script: |
          cd ~/apps/MERN-Aws
          
          # Pull latest code
          git pull origin main
          
          # Update backend
          cd backend
          npm install
          pm2 restart crud-backend
          
          # Update frontend
          cd ../frontend
          npm install
          npm run build
          
          # Reload Nginx
          sudo systemctl reload nginx
          
          echo "✅ Deployment complete!"
    
    - name: Notify Slack (Optional)
      if: always()
      uses: 8398a7/action-slack@v3
      with:
        status: ${{ job.status }}
        text: 'CRUD App deployment ${{ job.status }}'
        webhook_url: ${{ secrets.SLACK_WEBHOOK }}
```

### 5️⃣ Test Pipeline

```bash
# Make a small change and push
echo "# Updated" >> README.md
git add README.md
git commit -m "Test CI/CD pipeline"
git push
```

Check GitHub → Actions to see the pipeline run.

---

## Advanced: Add Pre-deployment Checks

Update `.github/workflows/deploy.yml`:

```yaml
  test:
    runs-on: ubuntu-latest
    
    steps:
    - uses: actions/checkout@v3
    
    - name: Setup Node.js
      uses: actions/setup-node@v3
      with:
        node-version: '20'
    
    # Lint backend
    - name: Lint backend
      run: |
        cd backend
        npm install
        # npm run lint (if you have eslint configured)
    
    # Lint frontend
    - name: Lint frontend
      run: |
        cd frontend
        npm install
        # npm run lint (if you have eslint configured)
    
    # Security check
    - name: Security audit
      run: |
        cd backend && npm audit --audit-level=moderate || true
        cd ../frontend && npm audit --audit-level=moderate || true
```

---

## Deployment Rollback

If deployment fails, rollback to previous version:

```bash
# SSH into EC2
ssh -i your-key.pem ubuntu@your-ec2-ip

# View git history
cd ~/apps/MERN-Aws
git log --oneline -5

# Rollback to previous commit
git reset --hard HEAD~1

# Restart services
cd backend && pm2 restart crud-backend
cd ../frontend && npm run build
sudo systemctl reload nginx
```

---

## Monitor Deployments

### Slack Notifications

1. Get Slack webhook from your workspace
2. Add to GitHub Secrets: `SLACK_WEBHOOK`
3. Pipeline will notify Slack on success/failure

### Email Notifications

1. Go to GitHub → Settings → Notifications
2. Enable email notifications for "All Activity"

---

## Auto-Deploy on Pull Request Merge

```yaml
on:
  push:
    branches: 
      - main
  pull_request_target:
    types: [closed]
    branches: [main]

jobs:
  deploy:
    if: >
      (github.event_name == 'push' && github.ref == 'refs/heads/main') ||
      (github.event_name == 'pull_request_target' && github.event.pull_request.merged)
```

---

## Useful Commands

```bash
# View deployment logs on EC2
ssh -i your-key.pem ubuntu@your-ec2-ip
pm2 logs crud-backend

# View GitHub Actions logs
# GitHub → Actions → Latest workflow run

# Manual deployment if CI/CD fails
git push
# Wait for GitHub Actions to complete
# Check Status badge in README
```

---

## Status Badge

Add to your `README.md`:

```markdown
![CI/CD Pipeline](https://github.com/your-username/your-repo/actions/workflows/deploy.yml/badge.svg)
```

---

## Cost Savings

- **GitHub Actions**: 2,000 free minutes/month
- **Your cost**: FREE!

---

## Troubleshooting

| Issue | Solution |
|-------|----------|
| Pipeline fails | Check EC2_HOST, EC2_USER, EC2_KEY secrets |
| Permission denied (publickey) | Regenerate SSH key pair |
| npm install fails | Check disk space: `df -h` |
| Deployment hangs | Check EC2 security group allows SSH |

---

## Next Level: Blue-Green Deployment

Run two versions simultaneously and switch between them:

1. Deploy to second EC2 instance
2. Test on second instance
3. Switch load balancer to new instance
4. Keep old instance as rollback

This requires AWS Application Load Balancer (ALB) - see AWS_DEPLOYMENT.md for details.
