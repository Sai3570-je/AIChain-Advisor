# 🚀 AIChain Advisor - Getting Started

## ⚡ Quick Start (30 seconds)

### 1️⃣ Double-click this file:
```
SIMPLE_START.bat
```

### 2️⃣ Wait for 3 windows to open
- Window 1: Blockchain
- Window 2: Backend  
- Window 3: Frontend

### 3️⃣ Browser opens automatically!
Go to: **http://localhost:3000**

---

## 📋 What You Need

- ✅ **Node.js v18+** ([Download here](https://nodejs.org/))
- ✅ **Windows 10/11**
- ✅ **10 minutes** for first-time setup

### Check if you have Node.js:
```bash
node --version
```
Should show: `v18.x.x` or higher

---

## 📁 Files to Use

| File | Purpose | When to Use |
|------|---------|-------------|
| **SIMPLE_START.bat** | Start everything (recommended) | Every time you want to run the app |
| **START_HERE.bat** | Faster automated start | Alternative startup method |
| **STOP_ALL.bat** | Stop all services | When you're done using the app |
| **HOW_TO_START.txt** | Detailed text instructions | If you need help |
| **QUICK_START_GUIDE.md** | Complete guide | For troubleshooting |

---

## 🎯 What Happens When You Start

```
┌─────────────────────────────────────────┐
│  SIMPLE_START.bat                       │
│  (You double-click this)                │
└─────────────────┬───────────────────────┘
                  │
                  ├──► Opens Window 1: Hardhat Blockchain
                  │    (Local Ethereum network)
                  │
                  ├──► Opens Window 2: Backend Server
                  │    (API on port 4000)
                  │
                  ├──► Opens Window 3: Frontend App
                  │    (Website on port 3000)
                  │
                  └──► Opens Browser
                       http://localhost:3000
```

---

## ✅ Success Checklist

After running `SIMPLE_START.bat`, you should see:

- [ ] 3 terminal windows opened (don't close them!)
- [ ] Browser opened to http://localhost:3000
- [ ] AIChain Advisor landing page loads
- [ ] No error messages in the terminal windows

---

## 🛑 How to Stop

### Method 1: Use the stop script
```
Double-click: STOP_ALL.bat
```

### Method 2: Close windows manually
Close all 3 terminal windows that opened

---

## ❓ Common Issues

### Issue: "Node.js is not installed"
**Fix**: 
1. Go to https://nodejs.org/
2. Download the LTS version
3. Install it
4. Restart your computer
5. Try again

### Issue: "Port already in use"
**Fix**:
1. Run `STOP_ALL.bat`
2. Wait 10 seconds
3. Run `SIMPLE_START.bat` again

### Issue: "Cannot connect" in browser
**Fix**:
1. Wait 30-60 seconds (services need time to start)
2. Make sure all 3 windows are still open
3. Refresh the browser
4. Check: http://localhost:4000/health (should show "healthy")

### Issue: Window closes immediately with error
**Fix**:
1. Open Command Prompt
2. Navigate to project folder:
   ```bash
   cd c:\Users\saiph\Downloads\aichain-advisor-complete
   ```
3. Install dependencies:
   ```bash
   npm install
   cd backend && npm install && cd ..
   cd frontend && npm install && cd ..
   ```
4. Try `SIMPLE_START.bat` again

---

## 🌐 URLs When Running

| Service | URL | What it does |
|---------|-----|--------------|
| **Frontend** | http://localhost:3000 | Main application (open this!) |
| **Backend** | http://localhost:4000 | API server |
| **Health Check** | http://localhost:4000/health | Check if backend is running |
| **Blockchain** | http://localhost:8545 | Local Ethereum network |

---

## 🎮 Using the Application

### Landing Page
- View features and benefits
- Click "Get Started" or "Launch App"

### Chat Interface
- Ask for investment recommendations
- Example: "I have $5000 to invest with medium risk tolerance"
- Get AI-driven strategy suggestions

### Dashboard
- View portfolio overview
- See allocation charts
- Check transaction history

### Connect Wallet (Optional)
- Click "Connect Wallet" button
- Use MetaMask or another Web3 wallet
- Network: Hardhat Local (Chain ID: 31337)

---

## 📊 What's Running

When you start the application, these services run:

1. **Hardhat Node** (Port 8545)
   - Local blockchain for testing
   - Pre-funded test accounts
   - Smart contracts deployed here

2. **Backend API** (Port 4000)
   - REST API server
   - Handles recommendations
   - Manages portfolio data

3. **Frontend App** (Port 3000)
   - React web application
   - User interface
   - Connects to backend and blockchain

---

## 🔧 Manual Start (Advanced)

If the batch files don't work, start manually:

### Terminal 1 - Blockchain:
```bash
cd c:\Users\saiph\Downloads\aichain-advisor-complete
npx hardhat node
```
**Keep open!**

### Terminal 2 - Deploy Contracts:
```bash
cd c:\Users\saiph\Downloads\aichain-advisor-complete
npx hardhat run scripts/deploy.ts --network localhost
node scripts/postdeploy-write-env.js
```

### Terminal 3 - Backend:
```bash
cd c:\Users\saiph\Downloads\aichain-advisor-complete\backend
npm run dev
```
**Keep open!**

### Terminal 4 - Frontend:
```bash
cd c:\Users\saiph\Downloads\aichain-advisor-complete\frontend
npm run dev
```
**Keep open!**

### Open Browser:
Go to: http://localhost:3000

---

## 💡 Tips

- **First time?** The initial startup takes 2-3 minutes
- **Subsequent starts** take about 30 seconds
- **Keep all 3 windows open** while using the app
- **Close windows** when you're done (or use STOP_ALL.bat)
- **Restart?** Just run SIMPLE_START.bat again

---

## 📚 More Information

- `HOW_TO_START.txt` - Simple text instructions
- `QUICK_START_GUIDE.md` - Comprehensive guide
- `RUNNING_SERVICES.md` - Technical details
- `README.md` - Project overview

---

## 🎉 You're Ready!

Just double-click **SIMPLE_START.bat** and you're good to go!

The application will:
- ✅ Install dependencies automatically
- ✅ Start all services
- ✅ Deploy smart contracts
- ✅ Open your browser
- ✅ Be ready to use in ~30 seconds

**Enjoy using AIChain Advisor!** 🚀
