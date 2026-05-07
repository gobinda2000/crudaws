# AWS EC2 Deployment Guide

Complete guide to deploy your CRUD app to AWS EC2.

## Prerequisites

- AWS Account
- EC2 instance (Ubuntu 22.04 recommended)
- Security group configured to allow ports 80, 443, 3000, 5000
- Domain name (optional, but recommended)

---

## Step 1: Launch EC2 Instance

1. Go to AWS Console → EC2 → Launch Instance
2. Choose **Ubuntu 22.04 LTS** (Free Tier eligible)
3. Instance type: **t2.micro** (Free Tier)
4. Configure Security Group:
   - Allow SSH (22) from your IP
   - Allow HTTP (80) from 0.0.0.0/0
   - Allow HTTPS (443) from 0.0.0.0/0
   - Allow 3000 from 0.0.0.0/0 (React)
   - Allow 5000 from 0.0.0.0/0 (Node.js)
5. Create/use a key pair and download `.pem` file
6. Launch instance and wait for it to be running

---

## Step 2: Connect to EC2 Instance

```bash
# Change permissions on your .pem file
chmod 400 your-key.pem

# Connect via SSH
ssh -i your-key.pem ubuntu@your-ec2-public-ip
```

---

## Step 3: Install Required Software

```bash
# Update system
sudo apt update
sudo apt upgrade -y

# Install Node.js and npm
curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
sudo apt install -y nodejs

# Verify installation
node --version
npm --version

# Install Git
sudo apt install -y git

# Install PM2 (process manager)
sudo npm install -g pm2

# Install Nginx (reverse proxy)
sudo apt install -y nginx

# Start Nginx
sudo systemctl start nginx
sudo systemctl enable nginx
```

---

## Step 4: Deploy Backend

```bash
# Create app directory
mkdir -p ~/apps
cd ~/apps

# Clone or upload your code (using git)
git clone your-repo-url
cd MERN-Aws

# Or upload via SCP (from your local machine):
# scp -i your-key.pem -r backend ubuntu@your-ec2-ip:/home/ubuntu/apps/MERN-Aws/

# Install backend dependencies
cd backend
npm install

# Create .env file
sudo nano .env
```

Add to `.env`:
```
SUPABASE_URL=your_supabase_url
SUPABASE_KEY=your_supabase_key
PORT=5000
NODE_ENV=production
```

Save with `Ctrl+O`, `Enter`, `Ctrl+X`

```bash
# Start backend with PM2
pm2 start server.js --name "crud-backend"
pm2 save
pm2 startup
```

---

## Step 5: Deploy Frontend

```bash
# Go to frontend directory
cd ~/apps/MERN-Aws/frontend

# Install dependencies
npm install

# Build React app
npm run build

# The build files are in frontend/build directory
```

---

## Step 6: Configure Nginx

```bash
# Create Nginx config
sudo nano /etc/nginx/sites-available/crud-app
```

Add this configuration:

```nginx
# Backend API
upstream backend {
    server localhost:5000;
}

# Frontend React App
server {
    listen 80;
    server_name your-ec2-public-ip;  # Or your domain name

    # React Frontend
    location / {
        root /home/ubuntu/apps/MERN-Aws/frontend/build;
        try_files $uri /index.html;
        expires 1h;
        add_header Cache-Control "public, immutable";
    }

    # API Backend
    location /api {
        proxy_pass http://backend;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }

    # Health check
    location /health {
        proxy_pass http://backend;
    }
}
```

Enable the site:
```bash
sudo ln -s /etc/nginx/sites-available/crud-app /etc/nginx/sites-enabled/
sudo nginx -t  # Test configuration
sudo systemctl reload nginx
```

---

## Step 7: Add SSL Certificate (Optional but Recommended)

```bash
# Install Certbot
sudo apt install -y certbot python3-certbot-nginx

# Get SSL certificate (requires domain name)
sudo certbot --nginx -d your-domain.com
```

---

## Step 8: Update Frontend Proxy

Update `frontend/package.json` to remove the local proxy:

```json
{
  "name": "crud-frontend",
  "version": "0.1.0",
  "private": true,
  "dependencies": {
    ...
  }
}
```

The API calls will now work through Nginx (`/api` routes).

---

## Step 9: Verify Deployment

```bash
# Check backend status
pm2 status
pm2 logs crud-backend

# Check Nginx status
sudo systemctl status nginx

# Test backend health
curl http://localhost:5000/health

# Test from browser
# Frontend: http://your-ec2-public-ip
# API: http://your-ec2-public-ip/api/items
```

---

## Common Commands

```bash
# PM2 Commands
pm2 restart crud-backend      # Restart backend
pm2 stop crud-backend         # Stop backend
pm2 start crud-backend        # Start backend
pm2 logs crud-backend         # View logs
pm2 delete crud-backend       # Remove from PM2

# Nginx Commands
sudo systemctl status nginx   # Check status
sudo systemctl restart nginx  # Restart Nginx
sudo nginx -t                 # Test config

# SSH into EC2
ssh -i your-key.pem ubuntu@your-ec2-public-ip

# Upload files via SCP
scp -i your-key.pem -r ./backend ubuntu@your-ec2-ip:/home/ubuntu/apps/MERN-Aws/
```

---

## Troubleshooting

### Backend not connecting to Supabase
- Verify Supabase credentials in `.env`
- Check EC2 security group allows outbound HTTPS

### Nginx 502 Bad Gateway
- Check if backend is running: `pm2 status`
- Verify port 5000 is correct: `netstat -tulpn | grep 5000`
- Restart Nginx: `sudo systemctl restart nginx`

### Port already in use
```bash
sudo lsof -i :5000  # Find process using port 5000
sudo kill -9 <PID>  # Kill process
```

### Build fails on EC2
- Increase swap space or use t2.small instance
- Reduce memory usage by building on local machine and uploading

---

## Scaling Tips

- **Load Balancer**: Use AWS ALB for multiple EC2 instances
- **Database**: Keep Supabase (managed, scales automatically)
- **CDN**: Use CloudFront for frontend static assets
- **Auto Scaling**: Create AMI and use Auto Scaling Groups
- **Monitoring**: Enable CloudWatch and set up alarms

---

## Estimated Costs (Monthly)

- EC2 t2.micro: Free (first year)
- Data transfer: ~$0-5 (first 1GB free)
- Supabase: Free tier (adequate for small apps)
- **Total: Free or <$10/month**

---

## Next Steps

1. Deploy to EC2 using this guide
2. Test all CRUD operations
3. Set up SSL with Certbot
4. Configure domain name (if you have one)
5. Enable monitoring and backups
6. Set up CI/CD pipeline (GitHub Actions)
