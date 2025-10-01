# AIChain Advisor

![AIChain Advisor](https://img.shields.io/badge/Version-1.0.0-blue.svg)
![License](https://img.shields.io/badge/License-MIT-green.svg)
![Build](https://img.shields.io/badge/Build-Passing-brightgreen.svg)

**AIChain Advisor** is an AI-powered DeFi investment advisory platform that provides personalized investment strategies, portfolio management, and real-time blockchain analytics. Built with cutting-edge Web3 technologies and powered by OpenAI's GPT-4, it offers intelligent, privacy-preserving financial advice for cryptocurrency investors.

---

## 🌟 Key Features

### 🤖 AI-Powered Investment Strategies
- **Intelligent Recommendations**: Get personalized DeFi investment strategies based on your risk profile and capital
- **Real-time Market Analysis**: AI analyzes current market conditions to provide optimal allocation strategies
- **Multi-Protocol Support**: Recommendations across major DeFi protocols (Aave, Compound, Uniswap, Curve, Lido, etc.)

### 💼 Portfolio Management
- **Live Portfolio Tracking**: Monitor your investments in real-time
- **Performance Analytics**: Track APY, allocations, and returns
- **Transaction History**: Complete audit trail of all your investment activities

### 🔒 Privacy & Security
- **Zero-Knowledge Proofs**: Privacy-preserving smart contracts
- **Encrypted Communications**: End-to-end encryption for sensitive data
- **Auditable Transactions**: On-chain verification with privacy guarantees

### 🔗 Web3 Integration
- **Multi-Wallet Support**: Connect with MetaMask, WalletConnect, Coinbase Wallet, and more
- **Smart Contract Automation**: Automated strategy execution on blockchain
- **Cross-Chain Compatible**: Support for multiple blockchain networks

---

## 🏗️ Tech Stack

### Frontend
- **React 19** - Modern UI library with latest features
- **TypeScript** - Type-safe development
- **Vite** - Lightning-fast build tool
- **TailwindCSS** - Utility-first CSS framework
- **Framer Motion** - Smooth animations
- **Recharts** - Data visualization
- **Wagmi & Viem** - Web3 React hooks and utilities
- **WalletConnect** - Multi-wallet connection protocol
- **React Router** - Client-side routing
- **Radix UI** - Accessible component primitives

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web application framework
- **OpenAI API** - GPT-4 powered AI recommendations
- **CORS** - Cross-origin resource sharing
- **dotenv** - Environment configuration

### Smart Contracts
- **Solidity 0.8.25** - Smart contract language
- **Hardhat** - Ethereum development environment
- **OpenZeppelin** - Secure contract libraries
- **TypeChain** - TypeScript bindings for contracts
- **Ethers.js v6** - Ethereum library

### Testing & Quality
- **Vitest** - Unit testing framework
- **Testing Library** - React component testing
- **Chai** - Assertion library
- **Solhint** - Solidity linter
- **ESLint** - JavaScript/TypeScript linter

---

## 📋 Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (v18 or higher) - [Download](https://nodejs.org/)
- **npm** or **yarn** - Package manager
- **Git** - Version control
- **MetaMask** or compatible Web3 wallet - [Install](https://metamask.io/)

---

## 🚀 Installation & Setup

### 1. Clone the Repository

```bash
git clone https://github.com/Sai3570-je/AIChain-Advisor.git
cd AIChain-Advisor
```

### 2. Install Root Dependencies

```bash
npm install
```

### 3. Install Frontend Dependencies

```bash
cd frontend
npm install
cd ..
```

### 4. Install Backend Dependencies

```bash
cd backend
npm install
cd ..
```

### 5. Configure Environment Variables

#### Root `.env` (for smart contracts)
```bash
cp .env.example .env
```

Edit `.env` and add:
```env
PRIVATE_KEY=your_private_key_here
BLOCKDAG_RPC_URL=http://127.0.0.1:8545
BLOCKDAG_CHAIN_ID=99999
ETHERSCAN_API_KEY=your_etherscan_api_key_here
CMC_API_KEY=your_coinmarketcap_api_key_here
```

#### Backend `.env`
```bash
cd backend
cp .env.example .env
```

Edit `backend/.env` and add:
```env
PORT=4000
OPENAI_API_KEY=your_openai_api_key_here
NODE_ENV=development
```

**Get your OpenAI API key**: [OpenAI Platform](https://platform.openai.com/api-keys)

#### Frontend `.env`
```bash
cd frontend
cp .env.example .env
```

Edit `frontend/.env` and add:
```env
VITE_API_URL=http://localhost:4000
VITE_WALLETCONNECT_PROJECT_ID=your_walletconnect_project_id_here
VITE_STRATEGY_CONTRACT_ADDRESS=0xCf7Ed3AccA5a467e9e704C703E8D87F634fB0Fc9
VITE_STRATEGY_CHAIN_ID=31337
```

**Get your WalletConnect Project ID**: [WalletConnect Cloud](https://cloud.walletconnect.com/)

---

## 🎯 Running the Application

### Development Mode

#### Option 1: Run All Services Separately

**Terminal 1 - Smart Contracts (Local Blockchain)**
```bash
npm run node
```

**Terminal 2 - Backend Server**
```bash
cd backend
npm run dev
```

**Terminal 3 - Frontend**
```bash
cd frontend
npm run dev
```

#### Option 2: Use Batch Scripts (Windows)

```bash
# Start all services
START_HERE.bat

# Or use the simple start script
SIMPLE_START.bat
```

### Access the Application

- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:4000
- **Local Blockchain**: http://localhost:8545

---

## 🔧 Smart Contract Deployment

### Compile Contracts

```bash
npm run compile
```

### Run Tests

```bash
npm test
```

### Deploy to Local Network

```bash
# Start local blockchain first
npm run node

# In another terminal, deploy contracts
npm run deploy:localhost
```

### Deploy to Testnet/Mainnet

```bash
npm run deploy
```

---

## 📦 Building for Production

### Build Frontend

```bash
cd frontend
npm run build
```

The production build will be in `frontend/dist/`

### Build Backend

The backend is ready for production as-is. Just ensure environment variables are set correctly.

---

## 🌐 Deployment

### Option 1: Full-Stack on Render

1. **Create a new Web Service** on [Render](https://render.com)
2. Connect your GitHub repository
3. Configure build settings:
   - **Build Command**: `npm install && cd frontend && npm install && npm run build && cd ../backend && npm install`
   - **Start Command**: `cd backend && npm start`
4. Add environment variables in Render dashboard
5. Deploy!

### Option 2: Split Deployment

#### Frontend on Vercel

1. Go to [Vercel](https://vercel.com)
2. Import your GitHub repository
3. Configure:
   - **Framework Preset**: Vite
   - **Root Directory**: `frontend`
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
4. Add environment variables
5. Deploy!

#### Backend on Render

1. Create a new Web Service on [Render](https://render.com)
2. Connect your GitHub repository
3. Configure:
   - **Root Directory**: `backend`
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`
4. Add environment variables
5. Deploy!

### Environment Variables for Production

**Frontend (Vercel)**
```env
VITE_API_URL=https://your-backend-url.onrender.com
VITE_WALLETCONNECT_PROJECT_ID=your_project_id
VITE_STRATEGY_CONTRACT_ADDRESS=deployed_contract_address
VITE_STRATEGY_CHAIN_ID=1 (or your target chain)
```

**Backend (Render)**
```env
PORT=4000
OPENAI_API_KEY=your_openai_api_key
NODE_ENV=production
```

---

## 🎨 Project Structure

```
aichain-advisor-complete/
├── contracts/              # Smart contracts
│   ├── AdvisorContract.sol
│   ├── AuditContract.sol
│   ├── PrivacyContract.sol
│   └── CompatAdapter.sol
├── scripts/               # Deployment scripts
│   ├── deploy.ts
│   └── interact.ts
├── test/                  # Smart contract tests
│   ├── AdvisorContract.test.ts
│   ├���─ AuditContract.test.ts
│   └── PrivacyContract.test.ts
├── frontend/              # React frontend
│   ├── src/
│   │   ├── components/   # React components
│   │   ├── pages/        # Page components
│   │   ├── hooks/        # Custom React hooks
│   │   ├── services/     # API services
│   │   ├── utils/        # Utility functions
│   │   └── types/        # TypeScript types
│   ├── public/           # Static assets
│   └── package.json
├── backend/               # Express backend
│   ├── server.js         # Main server file
│   └── package.json
├── hardhat.config.ts      # Hardhat configuration
├── tsconfig.json          # TypeScript configuration
└── package.json           # Root package.json
```

---

## 🔄 Project Workflow

### 1. User Journey

```
Landing Page → Connect Wallet → Chat Interface → Get AI Recommendations → 
Execute Strategy → Monitor Portfolio → View Analytics
```

### 2. Technical Flow

#### Investment Strategy Generation
1. User inputs investment goals and risk tolerance
2. Frontend sends request to backend API
3. Backend processes request with OpenAI GPT-4
4. AI generates personalized strategy with:
   - Asset allocations
   - Expected APY
   - Risk assessment
   - Step-by-step execution plan
5. Strategy returned to frontend for user review

#### Strategy Execution
1. User approves strategy
2. Frontend interacts with smart contracts via Web3
3. Smart contracts execute on-chain:
   - Record strategy hash
   - Execute allocations
   - Emit events for tracking
4. Transaction confirmed on blockchain
5. Portfolio updated in real-time

#### Portfolio Monitoring
1. Frontend queries smart contracts for portfolio data
2. Backend provides historical analytics
3. Real-time updates via blockchain events
4. Visual charts and metrics displayed

### 3. Smart Contract Architecture

```
AdvisorContract (Main)
├── Generates investment strategies
├── Records strategy hashes
└── Emits StrategyGenerated events

AuditContract
├── Tracks all strategy executions
├── Provides audit trail
└── Ensures transparency

PrivacyContract
├── Zero-knowledge proof verification
├── Encrypted data storage
└── Privacy-preserving operations

CompatAdapter
├── Cross-chain compatibility
└── Protocol adapters
```

---

## 🎯 What We Have Achieved

### ✅ Core Functionality
- **AI-Powered Recommendations**: Integrated OpenAI GPT-4 for intelligent investment advice
- **Smart Contract System**: Deployed secure, auditable smart contracts
- **Web3 Integration**: Seamless wallet connection and blockchain interaction
- **Real-time Portfolio Tracking**: Live updates and analytics
- **Privacy Features**: Zero-knowledge proofs and encrypted communications

### ✅ User Experience
- **Modern UI/UX**: Beautiful, responsive design with smooth animations
- **Multi-Wallet Support**: Compatible with major Web3 wallets
- **Interactive Chat**: Natural language interface for investment queries
- **Visual Analytics**: Charts and graphs for portfolio insights
- **Mobile Responsive**: Works perfectly on all devices

### ✅ Security & Quality
- **Audited Smart Contracts**: Using OpenZeppelin standards
- **Type Safety**: Full TypeScript implementation
- **Comprehensive Testing**: Unit and integration tests
- **Error Handling**: Robust error management throughout
- **Code Quality**: Linted and formatted codebase

### ✅ Developer Experience
- **Well-Documented**: Comprehensive README and inline comments
- **Easy Setup**: Simple installation and configuration
- **Development Tools**: Hot reload, debugging, and testing utilities
- **Deployment Ready**: Production-optimized builds

### 🚀 Innovation Highlights
1. **AI + Blockchain**: First-of-its-kind integration of GPT-4 with DeFi
2. **Privacy-First**: Zero-knowledge proofs for sensitive financial data
3. **Real-time Intelligence**: Live market analysis and recommendations
4. **User-Centric Design**: Simplified DeFi for mainstream adoption
5. **Scalable Architecture**: Modular design for future enhancements

---

## 🧪 Testing

### Run Smart Contract Tests

```bash
npm test
```

### Run Frontend Tests

```bash
cd frontend
npm test
```

### Run Tests in Watch Mode

```bash
cd frontend
npm run test:watch
```

### Coverage Report

```bash
npm run coverage
```

---

## 🔍 API Documentation

### Backend Endpoints

#### `GET /`
Returns API information and available endpoints.

#### `POST /recommendation`
Generate AI-powered investment strategy.

**Request Body:**
```json
{
  "prompt": "I have $5000 and want medium risk investments",
  "address": "0x..."
}
```

**Response:**
```json
{
  "plan": {
    "id": "strategy-123456789",
    "title": "Balanced Yield Strategy",
    "summary": "Diversified allocations...",
    "riskLevel": "Medium",
    "expectedApy": 12.5,
    "allocations": [...],
    "steps": [...],
    "reasoning": "...",
    "risks": "...",
    "tips": [...]
  }
}
```

#### `POST /chat`
General DeFi advice and questions.

**Request Body:**
```json
{
  "message": "What is yield farming?",
  "conversationHistory": [...]
}
```

#### `POST /execute`
Execute investment strategy (mock).

#### `GET /portfolio`
Get portfolio data and transaction history.

#### `GET /audit/:strategyId`
Get audit trail for a specific strategy.

#### `GET /health`
Health check endpoint.

---

## 🛠️ Troubleshooting

### Common Issues

#### Port Already in Use
```bash
# Kill process on port 3000 (frontend)
npx kill-port 3000

# Kill process on port 4000 (backend)
npx kill-port 4000
```

#### Wallet Connection Issues
- Ensure MetaMask is installed and unlocked
- Check that you're on the correct network
- Clear browser cache and try again

#### Smart Contract Deployment Fails
- Ensure local blockchain is running (`npm run node`)
- Check that you have sufficient test ETH
- Verify private key in `.env` file

#### OpenAI API Errors
- Verify API key is correct in `backend/.env`
- Check API quota and billing
- Ensure internet connection is stable

---

## 📚 Additional Resources

- [Hardhat Documentation](https://hardhat.org/docs)
- [React Documentation](https://react.dev)
- [OpenAI API Reference](https://platform.openai.com/docs)
- [Wagmi Documentation](https://wagmi.sh)
- [Viem Documentation](https://viem.sh)
- [TailwindCSS Documentation](https://tailwindcss.com/docs)

---

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

## 👥 Team

- **Developer**: Sai3570-je
- **Project**: AIChain Advisor
- **Version**: 1.0.0

---

## 🙏 Acknowledgments

- OpenZeppelin for secure smart contract libraries
- OpenAI for GPT-4 API
- The Ethereum and DeFi community
- All open-source contributors

---

## 📞 Support

For support, please open an issue on GitHub or contact the development team.

---

## 🔮 Future Roadmap

- [ ] Multi-chain support (Polygon, Arbitrum, Optimism)
- [ ] Advanced portfolio rebalancing algorithms
- [ ] Social trading features
- [ ] Mobile app (React Native)
- [ ] Integration with more DeFi protocols
- [ ] Advanced analytics and reporting
- [ ] DAO governance features
- [ ] NFT portfolio management

---

**Built with ❤️ by the AIChain Advisor Team**

⭐ Star us on GitHub if you find this project useful!
