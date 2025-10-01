import { expect } from "chai";
import { ethers } from "hardhat";

describe("AuditContract", function () {
  it("logs and retrieves decisions", async () => {
    const [user] = await ethers.getSigners();
    const Audit = await ethers.getContractFactory("AuditContract");
    const audit = await Audit.deploy();

    const strategyHash = ethers.keccak256(ethers.toUtf8Bytes("strat"));
    const txHash = ethers.keccak256(ethers.toUtf8Bytes("tx"));

    await expect(audit.logDecision(user.address, strategyHash, txHash)).to.emit(audit, "DecisionLogged");
    const logs = await audit.getAuditTrail(user.address);
    expect(logs.length).to.equal(1);
    expect(logs[0].strategyHash).to.equal(strategyHash);

    const ok = await audit.verifyDecision(user.address, strategyHash, txHash);
    expect(ok).to.equal(true);
  });
});
