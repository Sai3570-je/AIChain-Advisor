import { writeFileSync, readFileSync } from "fs";
import { join } from "path";

function main() {
  const json = JSON.parse(readFileSync("deployment.json", "utf8"));
  const adapterAddr: string = json.CompatAdapter;
  const chainId = 31337;
  const envPath = join(__dirname, "..", "frontend", ".env");
  let env = readFileSync(envPath, "utf8");
  env = env.replace(/VITE_STRATEGY_CONTRACT_ADDRESS=.*/g, `VITE_STRATEGY_CONTRACT_ADDRESS=${adapterAddr}`);
  env = env.replace(/VITE_STRATEGY_CHAIN_ID=.*/g, `VITE_STRATEGY_CHAIN_ID=${chainId}`);
  writeFileSync(envPath, env);
  console.log("Updated frontend .env with:");
  console.log("VITE_STRATEGY_CONTRACT_ADDRESS=", adapterAddr);
  console.log("VITE_STRATEGY_CHAIN_ID=", chainId);
}

main();
