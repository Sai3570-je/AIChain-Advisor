import { ethers } from "hardhat";

async function main() {
  const [deployer] = await ethers.getSigners();
  console.log("Deployer:", deployer.address);

  const Audit = await ethers.getContractFactory("AuditContract");
  const audit = await Audit.deploy();
  await audit.waitForDeployment();
  const addresses: Record<string, string> = {};
  addresses["AuditContract"] = await audit.getAddress();
  console.log("AuditContract:", addresses["AuditContract"]);

  const Oracle = await ethers.getContractFactory("MockOracle");
  const oracle = await Oracle.deploy();
  await oracle.waitForDeployment();
  addresses["MockOracle"] = await oracle.getAddress();
  console.log("MockOracle:", addresses["MockOracle"]);

  const Advisor = await ethers.getContractFactory("AdvisorContract");
  const advisor = await Advisor.deploy(deployer.address, await oracle.getAddress(), await audit.getAddress());
  await advisor.waitForDeployment();
  addresses["AdvisorContract"] = await advisor.getAddress();
  console.log("AdvisorContract:", addresses["AdvisorContract"]);

  const Adapter = await ethers.getContractFactory("CompatAdapter");
  const adapter = await Adapter.deploy(await advisor.getAddress(), await audit.getAddress());
  await adapter.waitForDeployment();
  addresses["CompatAdapter"] = await adapter.getAddress();
  console.log("CompatAdapter:", addresses["CompatAdapter"]);

  const Privacy = await ethers.getContractFactory("PrivacyContract");
  const privacy = await Privacy.deploy();
  await privacy.waitForDeployment();
  addresses["PrivacyContract"] = await privacy.getAddress();
  console.log("PrivacyContract:", addresses["PrivacyContract"]);

  // Persist deployment addresses for scripting
  const fs = await import("fs");
  fs.writeFileSync("deployment.json", JSON.stringify(addresses, null, 2));
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
