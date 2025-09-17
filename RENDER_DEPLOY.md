# 🚀 Render Deployment Guide

## Step-by-Step Render Deployment

### Prerequisites
✅ Your code is ready  
✅ Frontend deployed to Netlify: https://semfrontend.netlify.app

### Step 1: Sign Up / Login to Render
1. Go to https://render.com
2. Sign up or login (can use GitHub account)

### Step 2: Create New Web Service
1. Click **"New +"** → **"Web Service"**
2. Connect your GitHub repository
3. Select your SEM_automation repository

### Step 3: Configure Service Settings
```
Name: sem-automation-backend
Region: Oregon (US West) or closest to you
Branch: main
Root Directory: (leave blank - uses repository root)
Environment: Python 3
Build Command: pip install -r requirements.txt
Start Command: uvicorn src.main:app --host 0.0.0.0 --port $PORT
```

### Step 4: Set Environment Variables
Add these environment variables in Render dashboard:
```
OPENAI_API_KEY = your_openai_api_key_here
GOOGLE_ADS_DEVELOPER_TOKEN = your_google_ads_token_here
ALLOWED_ORIGINS = https://semfrontend.netlify.app
PYTHON_VERSION = 3.11.4
```

### Step 5: Deploy
1. Click **"Create Web Service"**
2. Render will automatically start building and deploying
3. Build typically takes 5-10 minutes

### Step 6: Get Your Render URL
Once deployed, you'll get a URL like:
`https://sem-automation-backend.onrender.com`

### Step 7: Update Frontend
```bash
cd /Users/pujeth/SEM_automation/react-frontend
netlify env:set REACT_APP_API_URL https://your-render-app.onrender.com
netlify deploy --prod
```

## Files Already Configured for Render ✅

### Procfile (Render Alternative)
Since Render doesn't use Procfile, it uses the Start Command in dashboard.

### requirements.txt ✅
All dependencies are listed and ready.

### Health Check Endpoints ✅
- `/` - Returns health status
- `/health` - Alternative health endpoint

### CORS Configuration ✅
Backend already configured to allow Netlify domain.

## Render Advantages
- ✅ Better handling of large dependencies
- ✅ Automatic SSL certificates
- ✅ Built-in monitoring
- ✅ Free tier available
- ✅ Automatic deploys from GitHub

## Troubleshooting Tips

### If Build Fails:
1. Check build logs in Render dashboard
2. May need to add system dependencies

### If Memory Issues:
1. Upgrade to paid plan for more memory
2. Or use the minimal requirements file we created

### Custom Start Command:
```bash
gunicorn src.main:app -w 4 -k uvicorn.workers.UvicornWorker --bind 0.0.0.0:$PORT
```

## Expected Timeline
- Build: 5-10 minutes
- Deploy: 1-2 minutes
- Total: ~10 minutes

Ready to proceed with Render deployment!