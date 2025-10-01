# Wallet Connection Setup Guide

## Overview
AIChain Advisor supports two wallet connection methods:
1. **MetaMask** - Browser extension or mobile app
2. **WalletConnect** - QR code scanning for mobile wallets

## Getting a WalletConnect Project ID

To enable WalletConnect functionality, you need to obtain a free Project ID from WalletConnect Cloud:

### Step 1: Create a WalletConnect Cloud Account
1. Visit [WalletConnect Cloud](https://cloud.walletconnect.com/)
2. Click "Sign Up" or "Get Started"
3. Sign up with your email or GitHub account

### Step 2: Create a New Project
1. Once logged in, click "Create New Project"
2. Fill in the project details:
   - **Project Name**: AIChain Advisor (or your preferred name)
   - **Project Description**: AI-driven BlockDAG DeFi strategist
   - **Project URL**: Your application URL (can use localhost for development)
3. Click "Create"

### Step 3: Get Your Project ID
1. After creating the project, you'll see your **Project ID** on the dashboard
2. Copy this Project ID (it looks like: `3c3b8e9c8f4e4d5a9b7c6d5e4f3a2b1c`)

### Step 4: Add to Your Environment
1. Open `frontend/.env` file
2. Replace the placeholder with your actual Project ID:
   ```
   VITE_WALLETCONNECT_PROJECT_ID=your_actual_project_id_here
   ```
3. Save the file
4. Restart the frontend server for changes to take effect

## Testing Wallet Connections

### Testing MetaMask
1. Install [MetaMask browser extension](https://metamask.io/download/)
2. Create or import a wallet
3. Click "Connect Wallet" on the AIChain Advisor homepage
4. Click "Launch MetaMask"
5. Approve the connection in the MetaMask popup

### Testing WalletConnect
1. Have a mobile wallet app installed (Trust Wallet, Rainbow, etc.)
2. Click "Connect Wallet" on the AIChain Advisor homepage
3. Click "Open QR Modal"
4. Scan the QR code with your mobile wallet app
5. Approve the connection on your mobile device

## Troubleshooting

### MetaMask Not Detected
- **Issue**: "MetaMask not detected" error
- **Solution**: 
  - Install MetaMask browser extension
  - Refresh the page after installation
  - Make sure MetaMask is unlocked

### WalletConnect QR Not Showing
- **Issue**: QR modal doesn't appear
- **Solution**:
  - Verify your Project ID is correctly set in `.env`
  - Check browser console for errors
  - Ensure you have internet connectivity
  - Try using a valid Project ID from WalletConnect Cloud

### Connection Fails
- **Issue**: Wallet connection fails or times out
- **Solution**:
  - Check your internet connection
  - Try disconnecting and reconnecting
  - Clear browser cache and cookies
  - Make sure you're on a supported network (Ethereum, Polygon, Arbitrum)

### Wrong Network
- **Issue**: Connected but on wrong network
- **Solution**:
  - The app will prompt you to switch networks
  - Approve the network switch in your wallet
  - Supported networks: Ethereum Mainnet, Polygon, Arbitrum

## Supported Networks

The application supports the following networks:
- **Ethereum Mainnet** (Chain ID: 1)
- **Polygon** (Chain ID: 137)
- **Arbitrum** (Chain ID: 42161)

## Security Notes

- Never share your private keys or seed phrases
- Always verify the connection URL before approving
- Use hardware wallets for large amounts
- The app uses encrypted communication for all wallet interactions
- Your wallet data never leaves your device

## Development Mode

For local development without a real WalletConnect Project ID:
- MetaMask will still work normally
- WalletConnect will be disabled but won't break the app
- A warning will appear in the console

## Need Help?

If you encounter issues:
1. Check the browser console for error messages
2. Verify all environment variables are set correctly
3. Ensure you're using a supported browser (Chrome, Firefox, Brave, Edge)
4. Try using a different wallet or connection method
