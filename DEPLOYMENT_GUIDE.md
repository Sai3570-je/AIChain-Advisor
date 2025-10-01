# 🚀 AIChain Advisor - Complete Deployment Guide

This guide provides step-by-step instructions for deploying AIChain Advisor to production.

---

## 📋 Pre-Deployment Checklist

Before deploying, ensure you have:

- ✅ GitHub account
- ✅ OpenAI API key ([Get one here](https://platform.openai.com/api-keys))
- ✅ WalletConnect Project ID ([Get one here](https://cloud.walletconnect.com/))
- ✅ Render account (for backend) or Vercel account (for full-stack)
- ✅ All code committed to GitHub repository

---

## 🎯 Deployment Options

### Option 1: Full-Stack on Render (Recommended for Beginners)
Deploy both frontend and backend on Render.

### Option 2: Split Deployment (Recommended for Production)
- Frontend on Vercel (better performance, CDN)
- Backend on Render (free tier available)

---

## 🔧 Option 1: Full-Stack Deployment on Render

### Step 1: Prepare Your Repository

1. Ensure all changes are committed:
```bash
git add .
git commit -m "Prepare for deployment"
git push origin main
```

### Step 2: Deploy Backend on Render

1. Go to [Render Dashboard](https://dashboard.render.com/)
2. Click **"New +"** → **"Web Service"**
3. Connect your GitHub repository
4. Configure the service:

   **Basic Settings:**
   - Name: `aichain-advisor-backend`
   - Region: Choose closest to your users
   - Branch: `main`
   - Root Directory: `backend`
   - Runtime: `Node`

   **Build & Deploy:**
   - Build Command: `npm install`
   - Start Command: `npm start`

   **Environment Variables:**
   Click "Add Environment Variable" and add:
   ```
   PORT = 4000
   NODE_ENV = production
   OPENAI_API_KEY = your_openai_api_key_here
   ```

5. Click **"Create Web Service"**
6. Wait for deployment (5-10 minutes)
7. Copy your backend URL (e.g., `https://aichain-advisor-backend.onrender.com`)

### Step 3: Deploy Frontend on Render

1. Click **"New +"** → **"Static Site"**
2. Connect your GitHub repository
3. Configure the site:

   **Basic Settings:**
   - Name: `aichain-advisor-frontend`
   - Branch: `main`
   - Root Directory: `frontend`

   **Build & Deploy:**
   - Build Command: `npm install && npm run build`
   - Publish Directory: `dist`

   **Environment Variables:**
   ```
   VITE_API_URL = https://aichain-advisor-backend.onrender.com
   VITE_WALLETCONNECT_PROJECT_ID = your_walletconnect_project_id
   VITE_STRATEGY_CONTRACT_ADDRESS = 0xCf7Ed3AccA5a467e9e704C703E8D87F634fB0Fc9
   VITE_STRATEGY_CHAIN_ID = 31337
   ```

4. Click **"Create Static Site"**
5. Wait for deployment (5-10 minutes)
6. Your app is live! 🎉

---

## 🚀 Option 2: Split Deployment (Vercel + Render)

### Step 1: Deploy Backend on Render

Follow **Step 2** from Option 1 above.

### Step 2: Deploy Frontend on Vercel

1. Go to [Vercel Dashboard](https://vercel.com/dashboard)
2. Click **"Add New..."** → **"Project"**
3. Import your GitHub repository
4. Configure the project:

   **Framework Preset:** Vite
   
   **Root Directory:** `frontend`
   
   **Build Settings:**
   - Build Command: `npm run build`
   - Output Directory: `dist`
   - Install Command: `npm install`

   **Environment Variables:**
   Click "Add" for each variable:
   ```
   VITE_API_URL = https://aichain-advisor-backend.onrender.com
   VITE_WALLETCONNECT_PROJECT_ID = your_walletconnect_project_id
   VITE_STRATEGY_CONTRACT_ADDRESS = 0xCf7Ed3AccA5a467e9e704C703E8D87F634fB0Fc9
   VITE_STRATEGY_CHAIN_ID = 31337
   ```

5. Click **"Deploy"**
6. Wait for deployment (2-5 minutes)
7. Your app is live on Vercel! 🎉

---

## 🔐 Environment Variables Reference

### Backend Environment Variables

| Variable | Description | Example |
|----------|-------------|---------|
| `PORT` | Server port | `4000` |
| `NODE_ENV` | Environment | `production` |
| `OPENAI_API_KEY` | OpenAI API key | `sk-...` |

### Frontend Environment Variables

| Variable | Description | Example |
|----------|-------------|---------|
| `VITE_API_URL` | Backend API URL | `https://your-backend.onrender.com` |
| `VITE_WALLETCONNECT_PROJECT_ID` | WalletConnect ID | `3c3b8e9c...` |
| `VITE_STRATEGY_CONTRACT_ADDRESS` | Smart contract address | `0xCf7Ed3...` |
| `VITE_STRATEGY_CHAIN_ID` | Blockchain chain ID | `31337` or `1` |

---

## 🧪 Testing Your Deployment

### 1. Test Backend API

Visit your backend URL:
```
https://your-backend-url.onrender.com
```

You should see:
```json
{
  "name": "AIChain Advisor API",
  "version": "1.0.0",
  "status": "running",
  "endpoints": {...}
}
```

### 2. Test Health Endpoint

```
https://your-backend-url.onrender.com/health
```

Should return:
```json
{
  "status": "healthy",
  "timestamp": "2024-01-01T00:00:00.000Z"
}
```

### 3. Test Frontend

1. Visit your frontend URL
2. Check that the landing page loads
3. Try connecting a wallet
4. Test the chat interface
5. Generate an investment strategy

---

## 🐛 Troubleshooting

### Backend Issues

#### "Application failed to respond"
- Check that `PORT` environment variable is set to `4000`
- Verify `npm start` command is correct
- Check logs in Render dashboard

#### "OpenAI API Error"
- Verify `OPENAI_API_KEY` is correct
- Check API quota and billing
- Ensure key has proper permissions

### Frontend Issues

#### "Failed to fetch" or CORS errors
- Verify `VITE_API_URL` points to correct backend URL
- Ensure backend is running and accessible
- Check that backend has CORS enabled (it does by default)

#### Blank page or build errors
- Check build logs in Vercel/Render
- Verify all environment variables are set
- Ensure `npm run build` works locally

#### Wallet connection fails
- Verify `VITE_WALLETCONNECT_PROJECT_ID` is correct
- Check that WalletConnect project is active
- Try different wallet (MetaMask, Coinbase, etc.)

---

## 🔄 Updating Your Deployment

### Automatic Deployments

Both Render and Vercel support automatic deployments:

1. Make changes to your code
2. Commit and push to GitHub:
   ```bash
   git add .
   git commit -m "Update feature X"
   git push origin main
   ```
3. Deployment happens automatically!

### Manual Deployments

**Render:**
1. Go to your service dashboard
2. Click "Manual Deploy" → "Deploy latest commit"

**Vercel:**
1. Go to your project dashboard
2. Click "Deployments" → "Redeploy"

---

## 📊 Monitoring Your Deployment

### Render Monitoring

- **Logs**: View real-time logs in the dashboard
- **Metrics**: CPU, memory, and bandwidth usage
- **Health Checks**: Automatic health monitoring

### Vercel Monitoring

- **Analytics**: Page views and performance metrics
- **Logs**: Function logs and errors
- **Speed Insights**: Core Web Vitals tracking

---

## 💰 Cost Considerations

### Free Tier Limits

**Render Free Tier:**
- 750 hours/month (enough for 1 service 24/7)
- Spins down after 15 minutes of inactivity
- 512 MB RAM
- Shared CPU

**Vercel Free Tier:**
- 100 GB bandwidth/month
- Unlimited deployments
- Automatic SSL
- Global CDN

### Upgrading

If you need more resources:
- **Render**: $7/month for Starter plan
- **Vercel**: $20/month for Pro plan

---

## 🔒 Security Best Practices

1. **Never commit `.env` files** - Use environment variables in deployment platforms
2. **Rotate API keys regularly** - Update OpenAI and WalletConnect keys periodically
3. **Use HTTPS only** - Both Render and Vercel provide free SSL
4. **Monitor API usage** - Set up alerts for unusual activity
5. **Keep dependencies updated** - Run `npm audit` regularly

---

## 🎯 Production Checklist

Before going live, ensure:

- [ ] All environment variables are set correctly
- [ ] Backend health check returns 200 OK
- [ ] Frontend loads without errors
- [ ] Wallet connection works
- [ ] AI recommendations generate successfully
- [ ] Portfolio tracking displays correctly
- [ ] All links and navigation work
- [ ] Mobile responsiveness is tested
- [ ] Error handling works properly
- [ ] Analytics/monitoring is set up

---

## 📞 Support

If you encounter issues:

1. Check the troubleshooting section above
2. Review deployment logs
3. Open an issue on GitHub
4. Contact the development team

---

## 🎉 Success!

Congratulations! Your AIChain Advisor is now live and accessible to users worldwide.

**Next Steps:**
- Share your deployment URL
- Gather user feedback
- Monitor performance
- Plan future enhancements

---

**Happy Deploying! 🚀**
