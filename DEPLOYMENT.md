# Deployment Guide: Render Backend + Vercel Frontend

This guide walks you through deploying your OCR Lab Report application with **Render** hosting the Python backend and **Vercel** hosting the React frontend.

## 🎯 Architecture Overview

- **Backend**: Python FastAPI on Render (with MongoDB)
- **Frontend**: React + Vite on Vercel
- **Cross-origin**: CORS configured for seamless communication

## 📋 Prerequisites

1. GitHub account
2. [Render account](https://render.com) (free)
3. [Vercel account](https://vercel.com) (free)
4. [Groq API key](https://console.groq.com/keys)

---

## 🚀 Step 1: Push to GitHub

```bash
# If not already done:
git remote add origin https://github.com/yourusername/ocr-lab-reports.git
git push -u origin master
```

---

## 🖥️ Step 2: Deploy Backend to Render

### 2.1 Create Web Service
1. Go to [Render Dashboard](https://dashboard.render.com)
2. Click **"New +"** → **"Web Service"**
3. Connect your GitHub repository
4. Configure service:
   - **Name**: `ocr-lab-backend`
   - **Environment**: `Python 3`
   - **Build Command**: `pip install -r backend/requirements.txt`
   - **Start Command**: `uvicorn backend.api:app --host 0.0.0.0 --port $PORT`
   - **Root Directory**: Leave empty (we handle paths in code)

### 2.2 Add Environment Variables
In Render dashboard, add these environment variables:

```bash
GROQ_API_KEY=your_groq_api_key_here
FLAGS_use_mkldnn=0
FLAGS_enable_pir_api=1
MONGO_CONNECTION_STRING=mongodb+srv://username:password@cluster.mongodb.net/lab_reports
```

### 2.3 Add MongoDB Database
1. In Render, click **"New +"** → **"PostgreSQL"** → **"MongoDB"** (if available)
2. OR use [MongoDB Atlas](https://www.mongodb.com/atlas) (free tier)
3. Update `MONGO_CONNECTION_STRING` with the connection URL

### 2.4 Deploy
- Click **"Create Web Service"**
- Wait for deployment (5-10 minutes)
- Note your backend URL: `https://ocr-lab-backend.onrender.com`

---

## 🌐 Step 3: Deploy Frontend to Vercel

### 3.1 Import Project
1. Go to [Vercel Dashboard](https://vercel.com/dashboard)
2. Click **"New Project"**
3. Import your GitHub repository
4. Configure build settings:
   - **Framework Preset**: Vite
   - **Root Directory**: `frontend`
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`

### 3.2 Add Environment Variables
In Vercel dashboard → Settings → Environment Variables:

```bash
VITE_API_URL=https://your-backend-app.onrender.com
```

Replace `your-backend-app` with your actual Render service name.

### 3.3 Deploy
- Click **"Deploy"**
- Wait for deployment (2-3 minutes)
- Your app will be live at: `https://your-app.vercel.app`

---

## 🔧 Step 4: Update CORS Configuration

Once you have your Vercel URL, update the backend CORS settings:

1. Edit `backend/api.py` CORS configuration:
```python
allow_origins=[
    "http://localhost:3000",
    "http://localhost:5173", 
    "https://your-app.vercel.app",  # Add your actual Vercel URL
    "https://*.vercel.app"
]
```

2. Commit and push changes:
```bash
git add .
git commit -m "Update CORS for production deployment"
git push
```

Render will auto-redeploy your backend.

---

## ✅ Step 5: Test Your Deployment

1. Visit your Vercel frontend URL
2. Try uploading a lab report image
3. Check that OCR processing works end-to-end
4. Verify data saves to MongoDB

---

## 🔍 Troubleshooting

### Backend Issues
- **Check Render logs**: Dashboard → Service → Logs
- **Common fixes**:
  - Verify environment variables are set
  - Check MongoDB connection string
  - Ensure Groq API key is valid

### Frontend Issues
- **Check Vercel logs**: Dashboard → Project → Functions → View Function Logs
- **Common fixes**:
  - Verify `VITE_API_URL` points to your Render backend
  - Check browser console for CORS errors
  - Ensure API endpoints return 200 status

### CORS Errors
- Add your exact Vercel URL to backend CORS origins
- Remove wildcards if needed for debugging
- Check browser network tab for preflight requests

---

## 🎉 Success!

Your OCR Lab Report application is now live:
- **Frontend**: `https://your-app.vercel.app`
- **Backend**: `https://your-backend.onrender.com`
- **Database**: MongoDB (Render/Atlas)

## 💰 Cost Breakdown

- **Render**: Free tier (750 hours/month)
- **Vercel**: Free tier (100GB bandwidth)  
- **MongoDB Atlas**: Free tier (512MB storage)
- **Total**: $0/month for moderate usage

---

## 🔄 Continuous Deployment

Both platforms auto-deploy when you push to GitHub:
- **Render**: Rebuilds backend on push to `master`
- **Vercel**: Rebuilds frontend on push to `master`

Perfect for ongoing development! 🚀