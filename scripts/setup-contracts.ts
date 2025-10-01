import { ethers } from "hardhat";

async function main() {
  const [owner, alice] = await ethers.getSigners();
  console.log("Owner:", owner.address);
  console.log("Alice:", alice.address);

  // Retrieve deployed instances by addresses via env or last deployment
  const auditAddr = process.env.AUDIT_ADDR as string;
  const oracleAddr = process.env.ORACLE_ADDR as string;
  const advisorAddr = process.env.ADVISOR_ADDR as string;
  const privacyAddr = process.env.PRIVACY_ADDR as string;

  if (!auditAddr || !oracleAddr || !advisorAddr || !privacyAddr) {
    throw new Error("Please set AUDIT_ADDR, ORACLE_ADDR, ADVISOR_ADDR, PRIVACY_ADDR env vars");
  }

  const oracle = await ethers.getContractAt("MockOracle", oracleAddr);
  const audit = await ethers.getContractAt("AuditContract", auditAddr);
  const advisor = await ethers.getContractAt("AdvisorContract", advisorAddr);
  const privacy = await ethers.getContractAt("PrivacyContract", privacyAddr);

  // Setup mock prices
  await (await oracle.setPrice("BTC", 65_000e8)).wait();
  await (await oracle.setPrice("ETH", 3_200e8)).wait();
  console.log("Oracle prices updated");

  // Grant consent and set preferences for Alice
  await (await privacy.connect(alice).grantConsent(ethers.keccak256(ethers.toUtf8Bytes("alice@example.com|salt")), "v1"))
    .wait();
  await (
    await advisor
      .connect(alice)
      .setPreferences(60, "Diversified crypto income", 365)
  ).wait();
  console.log("Alice consent + preferences set");

  // Execute an initial strategy
  const syms = ["BTC", "ETH", "USDC"];
  const amts = [ethers.parseEther("1"), ethers.parseEther("2"), ethers.parseEther("1000")];
  await (await advisor.connect(alice).executeStrategy(ethers.keccak256(ethers.randomBytes(32)), syms, amts)).wait();
  console.log("Strategy executed for Alice");
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
