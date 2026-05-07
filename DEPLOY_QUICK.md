# 🚀 Quick AWS EC2 Deployment Guide

Deploy your CRUD app to AWS EC2 in 10 minutes!

## Quick Setup (5 steps)

### 1️⃣ Launch EC2 Instance
- AWS Console → EC2 → Launch Instance
- Select: **Ubuntu 22.04 LTS** (Free Tier)
- Instance: **t2.micro**
- Security Group: Allow ports **22, 80, 443, 3000, 5000** from **0.0.0.0/0**
- Create/download key pair
- Launch ✅

### 2️⃣ Connect to Instance
```bash
chmod 400 your-key.pem
ssh -i your-key.pem ubuntu@your-ec2-public-ip
```

### 3️⃣ Run Auto-Deployment Script
```bash
# Download the deployment script
wget https://raw.githubusercontent.com/your-repo/deploy-ec2.sh
chmod +x deploy-ec2.sh
./deploy-ec2.sh
```

Or **manually install**:
```bash
sudo apt update && sudo apt upgrade -y
curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
sudo apt install -y nodejs npm git nginx
sudo npm install -g pm2

# Clone your repo
git clone your-repo-url
cd your-repo/backend
npm install
```

### 4️⃣ Configure Environment
```bash
cd ~/apps/MERN-Aws/backend
nano .env

# Add these:
SUPABASE_URL=your_url
SUPABASE_KEY=your_key
PORT=5000
NODE_ENV=production
```

### 5️⃣ Start Services
```bash
# Start backend
pm2 start server.js --name "crud-backend"
pm2 save

# Build and serve frontend
cd ../frontend
npm install
npm run build

# Configure Nginx (see AWS_DEPLOYMENT.md for full config)
sudo nano /etc/nginx/sites-available/crud-app
sudo systemctl reload nginx
```

---

## 🎯 Your App is LIVE! 

Access it at: **http://your-ec2-public-ip**

---

## 📊 Useful Commands

```bash
# Backend Management
pm2 status              # Check backend status
pm2 logs crud-backend   # View logs
pm2 restart crud-backend # Restart backend
pm2 stop crud-backend   # Stop backend

# Nginx Management
sudo systemctl status nginx    # Check Nginx
sudo systemctl restart nginx   # Restart
sudo nginx -t                  # Test config

# Monitoring
df -h                   # Disk space
free -h                 # Memory usage
htop                    # System monitor
```

---

## 🔒 SSL Certificate (FREE with Let's Encrypt)

```bash
sudo apt install -y certbot python3-certbot-nginx
sudo certbot --nginx -d your-domain.com
```

---

## 💰 Pricing

| Service | Cost |
|---------|------|
| EC2 t2.micro | FREE (1 year) |
| Data transfer | FREE (1GB/month) |
| Supabase | FREE |
| **Total** | **FREE** |

---

## ⚠️ Troubleshooting

| Issue | Solution |
|-------|----------|
| Can't connect | Check security group allows port 22 from your IP |
| Backend not running | `pm2 logs crud-backend` |
| 502 Bad Gateway | `pm2 restart crud-backend` |
| Port 5000 in use | `sudo lsof -i :5000 && sudo kill -9 <PID>` |

---

## 📱 Test API Endpoints

```bash
# Test backend
curl http://your-ec2-ip/health

# Get all items
curl http://your-ec2-ip/api/items

# Create item
curl -X POST http://your-ec2-ip/api/items \
  -H "Content-Type: application/json" \
  -d '{"title":"Test","description":"Test item"}'
```

---

## 🎓 Next Steps

1. ✅ Deploy to EC2
2. ✅ Test CRUD operations
3. ✅ Add SSL certificate
4. ✅ Configure domain name
5. ✅ Enable CloudWatch monitoring
6. ✅ Set up automatic backups

---

## 📚 Full Guide

See **AWS_DEPLOYMENT.md** for:
- Detailed step-by-step setup
- Nginx configuration
- CI/CD pipeline setup
- Scaling strategies
- Advanced monitoring
