#!/bin/bash

# AWS EC2 Deployment Script
# Run this on your EC2 instance after SSH

echo "🚀 Starting CRUD App Deployment..."

# Update system
echo "📦 Updating system packages..."
sudo apt update
sudo apt upgrade -y

# Install Node.js
echo "📦 Installing Node.js 20..."
curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
sudo apt install -y nodejs

# Install PM2
echo "📦 Installing PM2..."
sudo npm install -g pm2

# Install Nginx
echo "📦 Installing Nginx..."
sudo apt install -y nginx

# Install Git
echo "📦 Installing Git..."
sudo apt install -y git

# Create app directory
echo "📁 Creating app directory..."
mkdir -p ~/apps
cd ~/apps

# Deploy backend
echo "🔧 Deploying backend..."
cd backend
npm install

# Create .env file (user will edit manually)
echo "⚙️  Creating .env template..."
if [ ! -f .env ]; then
    cat > .env << EOF
SUPABASE_URL=your_supabase_url
SUPABASE_KEY=your_supabase_key
PORT=5000
NODE_ENV=production
EOF
    echo "✏️  Edit .env file with your Supabase credentials:"
    echo "   sudo nano ~/apps/MERN-Aws/backend/.env"
fi

# Start backend with PM2
echo "▶️  Starting backend with PM2..."
pm2 start server.js --name "crud-backend"
pm2 save
sudo pm2 startup -u ubuntu --hp /home/ubuntu

# Deploy frontend
echo "🔧 Deploying frontend..."
cd ../frontend
npm install
npm run build

# Configure Nginx
echo "⚙️  Configuring Nginx..."
sudo tee /etc/nginx/sites-available/crud-app > /dev/null << 'EOF'
upstream backend {
    server localhost:5000;
}

server {
    listen 80;
    server_name _;

    location / {
        root /home/ubuntu/apps/MERN-Aws/frontend/build;
        try_files $uri /index.html;
        expires 1h;
        add_header Cache-Control "public, immutable";
    }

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

    location /health {
        proxy_pass http://backend;
    }
}
EOF

# Enable Nginx site
sudo ln -sf /etc/nginx/sites-available/crud-app /etc/nginx/sites-enabled/
sudo rm -f /etc/nginx/sites-enabled/default

# Test and reload Nginx
sudo nginx -t
sudo systemctl reload nginx

echo ""
echo "✅ Deployment Complete!"
echo ""
echo "📋 Next Steps:"
echo "1. Edit .env file with your Supabase credentials:"
echo "   sudo nano ~/apps/MERN-Aws/backend/.env"
echo ""
echo "2. Restart backend:"
echo "   pm2 restart crud-backend"
echo ""
echo "3. Access your app:"
echo "   http://your-ec2-public-ip"
echo ""
echo "📝 Useful Commands:"
echo "   pm2 status          - Check backend status"
echo "   pm2 logs            - View logs"
echo "   pm2 restart all     - Restart services"
echo "   sudo systemctl status nginx  - Check Nginx"
echo ""
