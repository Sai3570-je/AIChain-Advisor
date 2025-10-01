# 🚀 Quick Start Guide - AIChain Advisor

## ⚡ Super Easy Method (Recommended)

### Step 1: Double-click this file
```
START_HERE.bat
```

That's it! The script will:
- ✅ Check if Node.js is installed
- ✅ Install all dependencies automatically
- ✅ Compile smart contracts
- ✅ Start the blockchain
- ✅ Deploy contracts
- ✅ Start backend server
- ✅ Start frontend app
- ✅ Open your browser automatically

### Step 2: Wait for browser to open
The application will automatically open at: **http://localhost:3000**

---

## 🛑 How to Stop

### Option 1: Use the stop script
Double-click: `STOP_ALL.bat`

### Option 2: Close the terminal windows
Close these 3 windows that opened:
1. "Hardhat Node"
2. "Backend API"
3. "Frontend App"

---

## 📋 Prerequisites

### Required:
- **Node.js v18 or higher** - [Download here](https://nodejs.org/)

### Check if you have Node.js:
Open Command Prompt and type:
```bash
node --version
```

If you see a version number (like v18.x.x or v20.x.x), you're good to go!

---

## 🔧 Manual Method (If automatic doesn't work)

### Terminal 1 - Start Blockchain:
```bash
npx hardhat node
```
Keep this window open!

### Terminal 2 - Deploy Contracts:
```bash
npx hardhat run scripts/deploy.ts --network localhost
node scripts/postdeploy-write-env.js
```

### Terminal 3 - Start Backend:
```bash
cd backend
npm run dev
```
Keep this window open!

### Terminal 4 - Start Frontend:
```bash
cd frontend
npm run dev
```
Keep this window open!

### Open Browser:
Go to: http://localhost:3000

---

## ❓ Troubleshooting

### Problem: "Node.js is not installed"
**Solution**: Install Node.js from https://nodejs.org/ (download the LTS version)

### Problem: "Port already in use"
**Solution**: 
1. Run `STOP_ALL.bat` to stop all services
2. Wait 5 seconds
3. Run `START_HERE.bat` again

### Problem: "npm install fails"
**Solution**: 
1. Open Command Prompt as Administrator
2. Navigate to the project folder:
   ```bash
   cd c:\Users\saiph\Downloads\aichain-advisor-complete
   ```
3. Run:
   ```bash
   npm install
   cd backend && npm install && cd ..
   cd frontend && npm install && cd ..
   ```

### Problem: "Contract deployment failed"
**Solution**: 
1. Make sure Hardhat node is running (Terminal 1)
2. Wait 10 seconds after starting Hardhat
3. Try deploying again:
   ```bash
   npx hardhat run scripts/deploy.ts --network localhost
   ```

### Problem: "Page won't load"
**Solution**: 
1. Check all 3 terminal windows are still open
2. Wait 30 seconds for all services to fully start
3. Try refreshing the browser
4. Check these URLs work:
   - Backend: http://localhost:4000/health
   - Frontend: http://localhost:3000

---

## 🌐 Service URLs

Once running, you can access:

| Service | URL | Purpose |
|---------|-----|---------|
| **Frontend** | http://localhost:3000 | Main application interface |
| **Backend API** | http://localhost:4000 | REST API server |
| **API Docs** | http://localhost:4000 | API endpoint information |
| **Health Check** | http://localhost:4000/health | Backend status |
| **Blockchain RPC** | http://localhost:8545 | Hardhat local network |

---

## 📱 Using the Application

### 1. Landing Page
- View features and information about AIChain Advisor
- Click "Get Started" or "Launch App"

### 2. Chat Interface
- Ask for investment recommendations
- Get AI-driven strategy suggestions
- View allocation breakdowns

### 3. Dashboard
- See your portfolio overview
- View transaction history
- Check audit trails

### 4. Connect Wallet (Optional)
- Click "Connect Wallet"
- Use MetaMask or another Web3 wallet
- Add Hardhat network if needed:
  - Network Name: `Hardhat Local`
  - RPC URL: `http://127.0.0.1:8545`
  - Chain ID: `31337`
  - Currency: `ETH`

---

## 🎯 What You Should See

### Terminal 1 (Hardhat Node):
```
Started HTTP and WebSocket JSON-RPC server at http://127.0.0.1:8545/

Accounts
========
Account #0: 0xf39Fd6e51aad88F6F4ce6aB8827279cffFb92266 (10000 ETH)
...
```

### Terminal 2 (Backend):
```
🚀 AIChain Advisor Backend running on http://localhost:4000
📊 API Documentation: http://localhost:4000
```

### Terminal 3 (Frontend):
```
VITE v6.x.x  ready in xxx ms

➜  Local:   http://localhost:3000/
➜  Network: use --host to expose
```

---

## ✅ Success Checklist

- [ ] Node.js installed (v18+)
- [ ] All dependencies installed
- [ ] Hardhat node running (Terminal 1)
- [ ] Contracts deployed successfully
- [ ] Backend running on port 4000
- [ ] Frontend running on port 3000
- [ ] Browser opens to http://localhost:3000
- [ ] Application loads without errors

---

## 🆘 Still Having Issues?

1. **Check Node.js version**: Must be v18 or higher
   ```bash
   node --version
   ```

2. **Check if ports are free**:
   ```bash
   netstat -ano | findstr :3000
   netstat -ano | findstr :4000
   netstat -ano | findstr :8545
   ```
   If you see output, ports are in use. Run `STOP_ALL.bat`

3. **Clean install**:
   ```bash
   rmdir /s /q node_modules
   rmdir /s /q backend\node_modules
   rmdir /s /q frontend\node_modules
   npm install
   cd backend && npm install && cd ..
   cd frontend && npm install && cd ..
   ```

4. **Check firewall**: Make sure Windows Firewall isn't blocking Node.js

---

## 📞 Need More Help?

Check these files in the project:
- `README.md` - Project overview
- `RUNNING_SERVICES.md` - Detailed service information
- `INSTALL.txt` - Installation instructions

---

**Last Updated**: 2025-01-30
**Version**: 1.0.0
