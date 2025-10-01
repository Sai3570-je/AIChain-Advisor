import { expect } from "chai";
import { ethers } from "hardhat";

describe("AdvisorContract", function () {
  async function fixture() {
    const [owner, user, other] = await ethers.getSigners();
    const Audit = await ethers.getContractFactory("AuditContract");
    const audit = await Audit.deploy();
    const Oracle = await ethers.getContractFactory("MockOracle");
    const oracle = await Oracle.deploy();
    const Advisor = await ethers.getContractFactory("AdvisorContract");
    const advisor = await Advisor.deploy(owner.address, await oracle.getAddress(), await audit.getAddress());
    return { owner, user, other, audit, oracle, advisor };
  }

  it("sets preferences and executes strategy", async () => {
    const { user, advisor } = await fixture();
    await expect(advisor.connect(user).setPreferences(70, "Growth", 365))
      .to.emit(advisor, "PreferencesUpdated");

    const syms = ["BTC", "ETH", "USDC"]; const amts = [ethers.parseEther("1"), ethers.parseEther("2"), ethers.parseEther("1000")];
    const gas = await advisor.connect(user).executeStrategy.estimateGas(ethers.keccak256(ethers.randomBytes(32)), syms, amts);
    expect(gas).to.be.lessThan(500_000n); // simple gas optimization check
    await expect(advisor.connect(user).executeStrategy(ethers.keccak256(ethers.randomBytes(32)), syms, amts))
      .to.emit(advisor, "StrategyExecuted");

    const val = await advisor.portfolioValueUsd(user.address);
    expect(val).to.be.gt(0n);
  });

  it("rebalances with oracle price changes", async () => {
    const { user, advisor, oracle } = await fixture();
    await advisor.connect(user).setPreferences(50, "Balanced", 180);
    const syms = ["ETH"]; const amts = [ethers.parseEther("5")];
    await advisor.connect(user).executeStrategy(ethers.keccak256(ethers.randomBytes(32)), syms, amts);
    const before = await advisor.portfolioValueUsd(user.address);
    await oracle.setPrice("ETH", 2500n * 10n ** 8n);
    await expect(advisor.connect(user).rebalancePortfolio(ethers.keccak256(ethers.randomBytes(32)), 5000))
      .to.emit(advisor, "PortfolioRebalanced");
    const after = await advisor.portfolioValueUsd(user.address);
    expect(after).to.not.equal(before);
  });

  it("withdraw resets portfolio and disallows zero-withdraw", async () => {
    const { user, advisor } = await fixture();
    await advisor.connect(user).setPreferences(60, "Income", 200);
    await advisor.connect(user).executeStrategy(ethers.keccak256(ethers.randomBytes(32)), ["USDC"], [ethers.parseEther("1000")]);
    expect(await advisor.portfolioValueUsd(user.address)).to.be.gt(0n);
    await advisor.connect(user).withdraw();
    expect(await advisor.portfolioValueUsd(user.address)).to.equal(0n);
    await expect(advisor.connect(user).withdraw()).to.be.revertedWith("zero");
  });

  it("reverts on zero amounts, invalid bps, and respects pause/unpause and oracle no-price", async () => {
    const { owner, user, advisor } = await fixture();
    await advisor.connect(user).setPreferences(50, "Balanced", 180);
    await expect(advisor.connect(user).executeStrategy(ethers.keccak256(ethers.randomBytes(32)), ["BTC"], [0]))
      .to.be.revertedWith("amt=0");

    // invalid bps
    await expect(advisor.connect(user).rebalancePortfolio(ethers.keccak256(ethers.randomBytes(32)), 10001)).to.be.revertedWith("bps>10000");

    // pause blocks state changes
    await advisor.connect(owner).pause();
    await expect(advisor.connect(user).setPreferences(10, "", 1)).to.be.revertedWithCustomError(advisor, "EnforcedPause");
    await expect(advisor.connect(user).withdraw()).to.be.revertedWithCustomError(advisor, "EnforcedPause");

    // unpause restores
    await advisor.connect(owner).unpause();
    await advisor.connect(user).setPreferences(10, "", 1);

    // unknown symbol should revert via oracle
    await expect(advisor.connect(user).executeStrategy(ethers.keccak256(ethers.randomBytes(32)), ["UNKNOWN"], [ethers.parseEther("1")]))
      .to.be.revertedWith("no-price");
  });
});
