# Netlify Deployment Instructions

## Frontend React App Deployment to Netlify

### Prerequisites
✅ React app builds successfully
✅ Netlify configuration files created

### Option 1: Deploy via Netlify CLI (Recommended)

1. **Install Netlify CLI** (if not already installed):
   ```bash
   npm install -g netlify-cli
   ```

2. **Login to Netlify**:
   ```bash
   cd /Users/pujeth/SEM_automation/react-frontend
   netlify login
   ```

3. **Initialize Netlify Site**:
   ```bash
   netlify init
   ```
   Choose "Create & configure a new site" and follow the prompts.

4. **Set Environment Variables**:
   ```bash
   netlify env:set REACT_APP_API_URL https://your-railway-app.railway.app
   ```
   Replace `your-railway-app` with your actual Railway deployment URL.

5. **Deploy**:
   ```bash
   netlify deploy --prod
   ```

### Option 2: Deploy via Netlify Web Interface

1. **Go to https://app.netlify.com/**

2. **Connect Repository**:
   - Click "New site from Git"
   - Connect your GitHub repository
   - Select the `react-frontend` folder as the base directory

3. **Configure Build Settings**:
   - Base directory: `react-frontend`
   - Build command: `npm run build`
   - Publish directory: `react-frontend/build`

4. **Set Environment Variables**:
   - Go to Site settings > Environment variables
   - Add: `REACT_APP_API_URL` = `https://your-railway-app.railway.app`

5. **Deploy**:
   - Click "Deploy site"

### Option 3: Manual Drag & Drop Deploy

1. **Build the app**:
   ```bash
   cd /Users/pujeth/SEM_automation/react-frontend
   npm run build
   ```

2. **Go to https://app.netlify.com/**

3. **Drag and drop** the `build` folder to deploy

### Files Configured for Netlify:
- ✅ `netlify.toml` - Build and redirect configuration
- ✅ `.env.example` - Environment variable template
- ✅ `.gitignore` - Excludes build files
- ✅ API proxy configuration for Railway backend

### Post-Deployment Steps:
1. Note your Netlify URL (e.g., `https://amazing-site-123456.netlify.app`)
2. Update the Railway backend CORS settings with your Netlify URL
3. Test the full application flow

### Custom Domain (Optional):
- In Netlify dashboard: Site settings > Domain management
- Add your custom domain and configure DNS