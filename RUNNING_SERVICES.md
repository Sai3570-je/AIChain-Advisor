# AIChain Advisor - Running Services

## ✅ All Services Successfully Started

### 1. Hardhat Local Blockchain Node
- **Status**: Running
- **Network**: localhost
- **Chain ID**: 31337
- **RPC URL**: http://127.0.0.1:8545
- **Purpose**: Local Ethereum development network for smart contracts

### 2. Smart Contracts Deployed
Successfully deployed to localhost network:
- **AuditContract**: `0x5FbDB2315678afecb367f032d93F642f64180aa3`
- **MockOracle**: `0xe7f1725E7734CE288F8367e1Bb143E90bb3F0512`
- **AdvisorContract**: `0x9fE46736679d2D9a65F0992F2272dE9f3c7fa6e0`
- **CompatAdapter**: `0xCf7Ed3AccA5a467e9e704C703E8D87F634fB0Fc9`
- **PrivacyContract**: `0xDc64a140Aa3E981100a9becA4E685f962f0cF6C9`

### 3. Backend API Server
- **Status**: Running ✅
- **URL**: http://localhost:4000
- **Health Check**: http://localhost:4000/health
- **API Documentation**: http://localhost:4000

#### Available Endpoints:
- `POST /recommendation` - Get AI-driven investment recommendations
- `POST /execute` - Execute a strategy
- `GET /portfolio` - Retrieve portfolio data
- `GET /audit/:strategyId` - Get audit trail for a strategy
- `GET /health` - Health check endpoint

### 4. Frontend Application
- **Status**: Running ✅
- **URL**: http://localhost:3000
- **Framework**: React + Vite + TypeScript
- **UI Library**: Tailwind CSS + Radix UI

## 🔗 Integration Status

### Frontend ↔ Backend
- ✅ Frontend configured to connect to backend at `http://localhost:4000`
- ✅ CORS enabled on backend for frontend requests
- ✅ API service layer properly configured with fallback data

### Frontend ↔ Smart Contracts
- ✅ Contract address updated in `.env`: `0xCf7Ed3AccA5a467e9e704C703E8D87F634fB0Fc9`
- ✅ Chain ID configured: `31337` (Hardhat local network)
- ✅ Web3 integration via wagmi/viem
- ✅ Fallback to API when wallet not connected

## 🚀 How to Access

1. **Open the Application**:
   - Navigate to: http://localhost:3000
   - The landing page should load with the AIChain Advisor interface

2. **Test Backend API**:
   ```bash
   curl http://localhost:4000/health
   curl http://localhost:4000/portfolio
   ```

3. **Connect Wallet** (Optional):
   - Use MetaMask or another Web3 wallet
   - Add Hardhat network:
     - Network Name: Hardhat Local
     - RPC URL: http://127.0.0.1:8545
     - Chain ID: 31337
     - Currency Symbol: ETH
   - Import test account (from Hardhat node output)

## 📝 Test Accounts

Hardhat provides test accounts with 10,000 ETH each:
- Account #0: `0xf39Fd6e51aad88F6F4ce6aB8827279cffFb92266`
- Private Key: `0xac0974bec39a17e36ba4a6b4d238ff944bacb478cbed5efcae784d7bf4f2ff80`

## 🛑 How to Stop Services

To stop all services, close the following terminal windows:
1. Hardhat Node terminal
2. Backend Server terminal
3. Frontend Server terminal

Or use Task Manager to end the Node.js processes.

## 🔄 How to Restart

Run the start script again:
```bash
start.bat
```

Or manually:
```bash
# Terminal 1: Start Hardhat node
npx hardhat node

# Terminal 2: Deploy contracts
npx hardhat run scripts/deploy.ts --network localhost
node scripts/postdeploy-write-env.js

# Terminal 3: Start backend
cd backend
npm run dev

# Terminal 4: Start frontend
cd frontend
npm run dev
```

## ✨ Features Available

1. **Landing Page**: Marketing and information about AIChain Advisor
2. **Chat Interface**: AI-driven investment strategy recommendations
3. **Dashboard**: Portfolio overview, allocations, and transaction history
4. **Wallet Integration**: Connect Web3 wallets for on-chain interactions
5. **Privacy Features**: ZK-proof verification (mock implementation)
6. **Audit Trail**: Transparent logging of all strategy executions

## 🧪 Testing

The application includes fallback data, so it works even without:
- Wallet connection
- Smart contract interaction
- External APIs

This ensures a smooth demo experience!

---

**Last Updated**: $(Get-Date)
**Status**: All systems operational ✅
