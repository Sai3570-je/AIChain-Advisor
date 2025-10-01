import { ethers } from "hardhat";

async function main() {
  const [user] = await ethers.getSigners();
  const advisorAddr = process.env.ADVISOR_ADDR as string;
  const advisor = await ethers.getContractAt("AdvisorContract", advisorAddr);

  const prefs = await advisor.preferences(user.address);
  console.log("Current preferences:", prefs);

  if (!prefs.set) {
    await (await advisor.setPreferences(50, "Balanced returns", 180)).wait();
    console.log("Preferences set");
  }

  const syms = ["BTC", "ETH", "USDC"];
  const amts = [ethers.parseEther("0.5"), ethers.parseEther("1"), ethers.parseEther("500")];
  await (await advisor.executeStrategy(ethers.keccak256(ethers.randomBytes(32)), syms, amts)).wait();
  console.log("Strategy executed. Portfolio:", (await advisor.portfolioValueUsd(user.address)).toString());
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
