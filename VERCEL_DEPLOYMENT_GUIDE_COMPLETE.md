# Complete Vercel Deployment Guide for AgriDetect

## ✅ Pre-Deployment Checklist

Your project is now ready for Vercel deployment. All configurations have been optimized.

## 🚀 Step-by-Step Deployment Process

### Method 1: Deploy via Vercel Dashboard (Recommended)

#### Step 1: Install Vercel CLI (Optional but Recommended)
```bash
npm install -g vercel
```

#### Step 2: Login to Vercel
```bash
vercel login
```

#### Step 3: Deploy
```bash
vercel
```

Follow the prompts:
- **Set up and deploy**: Yes
- **Which scope**: Select your account
- **Link to existing project**: No
- **Project name**: agridetect (or your preferred name)
- **In which directory is your code located**: ./
- **Want to modify settings**: No

#### Step 4: Deploy to Production
```bash
vercel --prod
```

### Method 2: Deploy via Vercel Website

#### Step 1: Go to Vercel
1. Visit https://vercel.com
2. Click "Sign Up" or "Login"
3. Connect with GitHub

#### Step 2: Import Your Project
1. Click "Add New Project"
2. Import from GitHub: `altavish-tech/Detect_Agri`
3. Click "Import"

#### Step 3: Configure Project
Vercel will auto-detect your settings, but verify:

**Framework Preset**: Vite
**Root Directory**: ./
**Build Command**: `npm run build`
**Output Directory**: `dist`
**Install Command**: `npm install`

#### Step 4: Environment Variables
Add these environment variables in Vercel Dashboard:

| Name | Value |
|------|-------|
| `VITE_API_URL` | `https://agridetect-3uzz.onrender.com/api` |

> You can add more environment variables later if needed.

#### Step 5: Deploy
1. Click "Deploy"
2. Wait for the build to complete (3-5 minutes)
3. Your site will be live at: `https://your-project.vercel.app`

## 🔧 Post-Deployment Configuration

### 1. Custom Domain (Optional)
1. Go to your project in Vercel
2. Click "Settings" → "Domains"
3. Add your custom domain
4. Follow DNS configuration instructions

### 2. Update Backend CORS
Your backend needs to allow requests from your Vercel domain.

In `backend/server.js`, update CORS settings:

```javascript
const cors = require('cors');

app.use(cors({
  origin: [
    'http://localhost:3000',
    'https://your-project.vercel.app',  // Add your Vercel URL
    'https://your-custom-domain.com'    // Add custom domain if any
  ],
  credentials: true
}));
```

Redeploy your backend after this change.

### 3. Environment Variables Management

#### Local Development
Create `.env` file (already in .gitignore):
```env
VITE_API_URL=http://localhost:5000/api
```

#### Production (Vercel)
Variables are set in Vercel Dashboard under:
**Project Settings → Environment Variables**

You can update them anytime without redeploying.

## 🎯 Deployment Commands Reference

```bash
# Install Vercel CLI
npm install -g vercel

# Login to Vercel
vercel login

# Deploy to preview
vercel

# Deploy to production
vercel --prod

# Check deployment status
vercel ls

# View logs
vercel logs

# Remove a deployment
vercel remove [deployment-url]
```

## 🔍 Troubleshooting Common Issues

### Issue 1: Build Fails with TypeScript Errors
**Solution**: Ensure all TypeScript errors are fixed before deploying.

```bash
# Check for errors locally
npm run build
```

### Issue 2: API Calls Failing (404/CORS)
**Solution**: 
1. Verify `VITE_API_URL` environment variable in Vercel
2. Check backend CORS settings
3. Ensure backend is running on Render

### Issue 3: Blank Page After Deployment
**Solution**:
1. Check browser console for errors
2. Verify all assets are loading correctly
3. Check if routing is working (should redirect to /index.html)

### Issue 4: Environment Variables Not Working
**Solution**:
1. Environment variables in Vite must start with `VITE_`
2. Redeploy after adding environment variables
3. Clear browser cache

### Issue 5: Large Files Warning
If you see warnings about large files:
```bash
# For video files, consider using Git LFS or external storage
git lfs install
git lfs track "*.mp4"
```

## 📊 Monitoring Your Deployment

### Vercel Dashboard Features
1. **Analytics**: View traffic and performance
2. **Logs**: Check build and runtime logs
3. **Deployments**: View all deployment history
4. **Domains**: Manage custom domains
5. **Environment Variables**: Update configuration

### Check Deployment Status
```bash
# View recent deployments
vercel ls

# Get deployment URL
vercel ls | head -n 2
```

## 🔄 Redeployment

### Automatic Redeployment
Vercel automatically redeploys when you push to your main branch:

```bash
git add .
git commit -m "Update feature"
git push origin main
```

### Manual Redeployment
```bash
vercel --prod
```

## 🌐 Your URLs After Deployment

**Frontend (Vercel)**: `https://your-project.vercel.app`
**Backend (Render)**: `https://agridetect-3uzz.onrender.com/api`

## ✅ Verification Checklist

After deployment, verify:

- [ ] Website loads correctly
- [ ] All pages are accessible
- [ ] API calls work (login, data fetching)
- [ ] Images and assets load
- [ ] Routing works (refresh page on any route)
- [ ] Mobile responsiveness
- [ ] No console errors
- [ ] Forms submit correctly
- [ ] Authentication works

## 🎉 Success!

Your AgriDetect application should now be live on Vercel!

### Next Steps:
1. Test all functionality
2. Set up custom domain (optional)
3. Configure analytics (optional)
4. Set up monitoring alerts (optional)
5. Share your deployed URL!

## 📞 Support

If you encounter any issues:
1. Check Vercel documentation: https://vercel.com/docs
2. Check build logs in Vercel Dashboard
3. Review this guide's troubleshooting section

---

**Deployed URLs:**
- Frontend: Will be provided after deployment
- Backend API: https://agridetect-3uzz.onrender.com/api
- GitHub Repo: https://github.com/altavish-tech/Detect_Agri
