# 🚀 Deploy AIChain Advisor to Render

## ✅ Prerequisites

- ✅ OpenAI API Key (you have it in `backend/.env`)
- ⏳ Render Account
- ⏳ WalletConnect Project ID

---

## STEP 1: Get WalletConnect Project ID (5 min)

1. Go to: https://cloud.walletconnect.com/
2. Sign up and create new project: "AIChain Advisor"
3. Copy your Project ID
4. Save it for later

---

## STEP 2: Deploy Backend on Render (10 min)

1. Go to: https://dashboard.render.com/register
2. Sign up with GitHub
3. Click "New +" → "Web Service"
4. Connect repository: "AIChain-Advisor"
5. Configure:
   - Name: `aichain-advisor-backend`
   - Root Directory: `backend`
   - Build Command: `npm install`
   - Start Command: `npm start`
6. Add Environment Variables:
   - `PORT` = `4000`
   - `NODE_ENV` = `production`
   - `OPENAI_API_KEY` = [Copy from your backend/.env file]
7. Click "Create Web Service"
8. Wait 5-10 minutes
9. **SAVE YOUR BACKEND URL**

---

## STEP 3: Deploy Frontend on Render (10 min)

1. Click "New +" → "Static Site"
2. Connect repository: "AIChain-Advisor"
3. Configure:
   - Name: `aichain-advisor-frontend`
   - Root Directory: `frontend`
   - Build Command: `npm install && npm run build`
   - Publish Directory: `dist`
4. Add Environment Variables:
   - `VITE_API_URL` = [Your backend URL from Step 2]
   - `VITE_WALLETCONNECT_PROJECT_ID` = [Your Project ID from Step 1]
   - `VITE_STRATEGY_CONTRACT_ADDRESS` = `0xCf7Ed3AccA5a467e9e704C703E8D87F634fB0Fc9`
   - `VITE_STRATEGY_CHAIN_ID` = `31337`
5. Click "Create Static Site"
6. Wait 5-10 minutes
7. **YOUR APP IS LIVE!** 🎉

---

## ✅ Test Your Deployment

1. Visit your frontend URL
2. Landing page should load
3. Try the chat: "I have $5000 and want medium risk investments"
4. AI should generate a strategy

---

**Total Time**: 30 minutes
**Cost**: Free tier available

For detailed instructions, see `DEPLOYMENT_GUIDE.md`
