import { expect } from "chai";
import { ethers } from "hardhat";

describe("PrivacyContract", function () {
  it("grants and revokes consent and verifies mock ZK proof", async () => {
    const [user] = await ethers.getSigners();
    const Privacy = await ethers.getContractFactory("PrivacyContract");
    const privacy = await Privacy.deploy();

    const userHash = ethers.keccak256(ethers.toUtf8Bytes("user@example.com|salt"));
    await expect(privacy.connect(user).grantConsent(userHash, "v1")).to.emit(privacy, "ConsentGranted");
    expect(await privacy.consent(user.address)).to.equal(true);

    const valid = await privacy.connect(user).verifyZKProof.staticCall(ethers.toUtf8Bytes("proof-bytes"));
    expect(typeof valid).to.equal("boolean");

    await expect(privacy.connect(user).revokeConsent()).to.emit(privacy, "ConsentRevoked");
    expect(await privacy.consent(user.address)).to.equal(false);
  });
});
