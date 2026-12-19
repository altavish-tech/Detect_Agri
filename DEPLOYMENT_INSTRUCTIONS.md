# AgriDetect Deployment Instructions

## 🚀 Quick Fix - Using Ngrok (Temporary Testing)

This is the **fastest way** to test your deployed frontend with your local backend:

### Step 1: Install Ngrok
```bash
# Download from https://ngrok.com/download
# Or use package manager:
choco install ngrok  # Windows
```

### Step 2: Start Your Backend
```bash
cd backend
npm start
```

### Step 3: Expose Backend with Ngrok
```bash
# In a new terminal
ngrok http 5000
```

You'll get a URL like: `https://abc123.ngrok-free.app`

### Step 4: Update Vercel Environment Variable
1. Go to your Vercel project dashboard
2. Go to **Settings** → **Environment Variables**
3. Add new variable:
   - Name: `VITE_API_URL`
   - Value: `https://abc123.ngrok-free.app/api` (use YOUR ngrok URL)
4. Click **Save**
5. Go to **Deployments** → Select latest → **Redeploy**

---

## 🌐 Permanent Solution - Deploy Backend to Render (Recommended)

### Step 1: Prepare Your Repository
```bash
# Make sure all backend files are committed
git add backend/ render.yaml
git commit -m "Add backend deployment configuration"
git push origin agridetect-update
```

### Step 2: Deploy on Render

1. Go to [Render.com](https://render.com) and sign up/login
2. Click **New +** → **Web Service**
3. Connect your GitHub repository
4. Select `agridetect-update` branch
5. Render will auto-detect `render.yaml` configuration
6. Click **Apply** and wait for deployment

### Step 3: Get Your Backend URL
After deployment, you'll get a URL like:
`https://agridetect-backend.onrender.com`

### Step 4: Update Vercel Environment
1. Go to Vercel project → **Settings** → **Environment Variables**
2. Update `VITE_API_URL`:
   - Value: `https://agridetect-backend.onrender.com/api`
3. **Redeploy** the frontend

---

## 📝 Alternative: Manual Render Setup

If `render.yaml` doesn't work:

1. Create **New Web Service** on Render
2. Connect your repository
3. Configure manually:
   - **Name**: `agridetect-backend`
   - **Root Directory**: `backend`
   - **Environment**: `Node`
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`
   - **Plan**: Free

4. Add Environment Variables:
   ```
   NODE_ENV=production
   PORT=10000
   FRONTEND_URL=https://agri-detect-git-agridetect-update-nex-gen-x-vercel.app
   JWT_SECRET=your-secret-jwt-key-change-this
   DB_PATH=./database/agridetect.db
   UPLOAD_DIR=./uploads
   ```

5. Add Persistent Disk:
   - **Mount Path**: `/opt/render/project/src/backend`
   - **Size**: 1 GB

---

## 🔧 Vercel Environment Setup

After backend is deployed, configure Vercel:

1. Go to your Vercel project
2. **Settings** → **Environment Variables**
3. Add/Update:
   ```
   VITE_API_URL=https://your-backend-url.onrender.com/api
   ```
4. Apply to: **Production**, **Preview**, and **Development**
5. Redeploy

---

## ✅ Testing

After deployment:
1. Visit your Vercel URL
2. Try logging in with student account:
   - Email: `priya.sharma@student.com`
   - Password: `student123`

3. Check browser console for any CORS errors

---

## 🐛 Troubleshooting

### "Cannot connect to server" Error
- Check if backend is running (visit backend URL in browser)
- Verify `VITE_API_URL` in Vercel settings
- Check CORS configuration in backend

### Database/Login Issues
- Backend needs persistent disk on Render
- Check backend logs on Render dashboard
- Verify JWT_SECRET is set

### Images/Videos Not Loading
- Backend needs storage disk mounted
- Check upload directory permissions
- Verify file paths in database

---

## 📞 Support

If you need help, check:
- Backend logs on Render dashboard
- Vercel deployment logs
- Browser console for errors
