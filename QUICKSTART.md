# 🚀 Quick Start Guide

Get AIChain Advisor running in 3 simple steps!

## Prerequisites

- **Node.js v18 or higher** installed on your computer
  - Download from: https://nodejs.org/

## Step 1: Extract the ZIP file

Extract all files to a folder on your computer (e.g., `C:\aichain-advisor` or `~/aichain-advisor`)

## Step 2: Choose Your Operating System

### 🪟 Windows Users

1. Double-click `start.bat`
2. Wait for the servers to start
3. Open your browser to http://localhost:3000

### 🍎 macOS / 🐧 Linux Users

1. Open Terminal
2. Navigate to the extracted folder:
   ```bash
   cd path/to/aichain-advisor
   ```
3. Make the script executable:
   ```bash
   chmod +x start.sh
   ```
4. Run the script:
   ```bash
   ./start.sh
   ```
5. Open your browser to http://localhost:3000

## Step 3: Manual Setup (If Scripts Don't Work)

### Terminal 1 - Backend:
```bash
cd backend
npm install
npm run dev
```

### Terminal 2 - Frontend:
```bash
cd frontend
npm install
npm run dev
```

### Open Browser:
Navigate to http://localhost:3000

## ✅ What You Should See

1. **Backend Terminal**: 
   ```
   🚀 AIChain Advisor Backend running on http://localhost:4000
   ```

2. **Frontend Terminal**:
   ```
   ➜  Local:   http://localhost:3000/
   ```

3. **Browser**: 
   - Beautiful dark-themed landing page
   - "Connect Wallet" button in the navbar
   - Smooth animations

## 🎮 Using the App

1. **Explore**: Browse the landing page to learn about features
2. **Connect**: Click "Connect Wallet" (MetaMask or WalletConnect)
3. **Chat**: Navigate to the chat page and ask the AI for strategies
4. **Dashboard**: View your portfolio and transactions

## 🐛 Common Issues

### "Port already in use"
Close any applications using ports 3000 or 4000, then restart.

### "Module not found"
Delete `node_modules` folders and run `npm install` again in both backend and frontend.

### Wallet won't connect
1. Install MetaMask browser extension
2. Make sure you're on a supported network (Ethereum, Polygon, or Arbitrum)

## 📚 Need More Help?

See the main `README.md` file for:
- Detailed documentation
- Configuration options
- Deployment guides
- Troubleshooting

## 🎉 That's It!

You're all set. Enjoy exploring AIChain Advisor!

---

**Questions?** Check the detailed README.md or open an issue.