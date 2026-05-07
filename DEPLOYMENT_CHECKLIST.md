# 📋 AWS EC2 Deployment Checklist

Use this checklist to ensure smooth deployment.

## Pre-Deployment ✓

- [ ] Git repository set up (optional but recommended)
- [ ] Backend code tested locally
- [ ] Frontend built and tested locally
- [ ] Supabase database table created
- [ ] Supabase API key and URL ready
- [ ] AWS account created and logged in

---

## AWS Setup ✓

- [ ] EC2 instance launched (Ubuntu 22.04 LTS, t2.micro)
- [ ] Security group configured:
  - [ ] SSH (22) - from your IP
  - [ ] HTTP (80) - from 0.0.0.0/0
  - [ ] HTTPS (443) - from 0.0.0.0/0
  - [ ] 3000 - from 0.0.0.0/0
  - [ ] 5000 - from 0.0.0.0/0
- [ ] Key pair downloaded and saved securely
- [ ] Instance is in "Running" state

---

## SSH Connection ✓

- [ ] Key pair has correct permissions (chmod 400)
- [ ] Can successfully SSH into instance
- [ ] Running Ubuntu 22.04 LTS

---

## Software Installation ✓

- [ ] System updated: `sudo apt update && sudo apt upgrade -y`
- [ ] Node.js 20 installed: `node --version`
- [ ] npm installed: `npm --version`
- [ ] PM2 installed globally: `pm2 --version`
- [ ] Git installed: `git --version`
- [ ] Nginx installed: `nginx --version`

---

## Backend Deployment ✓

- [ ] Code uploaded/cloned to ~/apps/MERN-Aws/backend
- [ ] Dependencies installed: `npm install` (no errors)
- [ ] .env file created with:
  - [ ] SUPABASE_URL
  - [ ] SUPABASE_KEY
  - [ ] PORT=5000
  - [ ] NODE_ENV=production
- [ ] Backend starts successfully: `pm2 start server.js`
- [ ] PM2 auto-restart configured: `pm2 startup` and `pm2 save`
- [ ] Can access: `curl http://localhost:5000/health`

---

## Frontend Deployment ✓

- [ ] Code uploaded to ~/apps/MERN-Aws/frontend
- [ ] Dependencies installed: `npm install`
- [ ] Build successful: `npm run build`
- [ ] Build folder exists: `ls -la build/`
- [ ] index.html in build folder

---

## Nginx Configuration ✓

- [ ] Config file created: `/etc/nginx/sites-available/crud-app`
- [ ] Config includes backend proxy settings
- [ ] Config includes frontend static serving
- [ ] Symlink created: `ln -s sites-available/crud-app sites-enabled/`
- [ ] Config test passes: `sudo nginx -t`
- [ ] Nginx restarted: `sudo systemctl reload nginx`
- [ ] Can access frontend: `curl http://localhost` (or your IP)

---

## Testing ✓

- [ ] Backend health check: `curl http://your-ip/health`
- [ ] Get items endpoint: `curl http://your-ip/api/items`
- [ ] Frontend loads in browser: `http://your-ip`
- [ ] Can create item from UI
- [ ] Can read items from UI
- [ ] Can update item from UI
- [ ] Can delete item from UI
- [ ] No console errors in browser
- [ ] No errors in: `pm2 logs crud-backend`

---

## Security (Optional but Recommended) ✓

- [ ] SSL certificate obtained: `sudo certbot --nginx`
- [ ] HTTPS redirects HTTP: `curl http://your-ip` → `https://`
- [ ] Certificate auto-renewal set up
- [ ] Security group restricts SSH to your IP only

---

## Monitoring ✓

- [ ] Can check backend status: `pm2 status`
- [ ] Can view logs: `pm2 logs crud-backend`
- [ ] Nginx status ok: `sudo systemctl status nginx`
- [ ] Disk space adequate: `df -h`
- [ ] Memory usage acceptable: `free -h`

---

## Domain Setup (If using domain) ✓

- [ ] Domain DNS configured to point to EC2 public IP
- [ ] Nginx config updated with domain name
- [ ] SSL certificate issued for domain
- [ ] Can access: `https://your-domain.com`

---

## Post-Deployment ✓

- [ ] Bookmarked EC2 instance details
- [ ] Backed up configuration files
- [ ] Set up CloudWatch alarms (optional)
- [ ] Created AMI for backup (optional)
- [ ] Documented deployment steps for team
- [ ] Added to project README

---

## Common Issues & Fixes

| Issue | Status | Notes |
|-------|--------|-------|
| Port already in use | [ ] | Check: `sudo lsof -i :5000` |
| CORS errors | [ ] | Verify frontend URL in CORS config |
| Database connection fails | [ ] | Check .env credentials |
| 502 Bad Gateway | [ ] | Restart backend: `pm2 restart` |
| Nginx not starting | [ ] | Test config: `sudo nginx -t` |

---

## Performance Baseline

Record these values for monitoring:

- **CPU Usage**: ____%
- **Memory Usage**: ____%
- **Disk Usage**: ____%
- **Backend Response Time**: ____ms
- **Frontend Load Time**: ____s

---

## Rollback Plan

If deployment fails:

1. [ ] SSH into instance
2. [ ] Check logs: `pm2 logs`
3. [ ] Stop backend: `pm2 stop all`
4. [ ] Fix issue (check git, npm, .env)
5. [ ] Restart: `pm2 start all`
6. [ ] Test: `curl http://localhost:5000/health`

---

## Sign-off

- **Deployed by**: ___________________
- **Date**: ___________________
- **Time**: ___________________
- **Instance IP**: ___________________
- **Domain** (if any): ___________________
- **Notes**: ___________________

---

**✅ All checked? Your app is ready for production!**
