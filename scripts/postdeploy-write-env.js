const fs = require('fs');
const path = require('path');

function main() {
  const deployPath = path.join(__dirname, '..', 'deployment.json');
  if (!fs.existsSync(deployPath)) {
    console.error('deployment.json not found. Did deployment run?');
    process.exit(1);
  }
  const json = JSON.parse(fs.readFileSync(deployPath, 'utf8'));
  const adapterAddr = json.CompatAdapter;
  if (!adapterAddr) {
    console.error('CompatAdapter address missing in deployment.json');
    process.exit(1);
  }
  const chainId = 31337;
  const envPath = path.join(__dirname, '..', 'frontend', '.env');
  if (!fs.existsSync(envPath)) {
    console.error('.env not found in frontend');
    process.exit(1);
  }
  let env = fs.readFileSync(envPath, 'utf8');
  env = env.replace(/VITE_STRATEGY_CONTRACT_ADDRESS=.*/g, `VITE_STRATEGY_CONTRACT_ADDRESS=${adapterAddr}`);
  env = env.replace(/VITE_STRATEGY_CHAIN_ID=.*/g, `VITE_STRATEGY_CHAIN_ID=${chainId}`);
  fs.writeFileSync(envPath, env);
  console.log('Updated frontend .env with:');
  console.log('VITE_STRATEGY_CONTRACT_ADDRESS=', adapterAddr);
  console.log('VITE_STRATEGY_CHAIN_ID=', chainId);
}

main();
