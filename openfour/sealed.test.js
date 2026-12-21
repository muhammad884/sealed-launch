const { expect } = require("chai");
const { ethers } = require("hardhat");

const TOKEN_UNIT = 10n ** 18n;
const MAX_SUPPLY = 1_000_000n * TOKEN_UNIT;
const SALE_AMOUNT = 800_000n * TOKEN_UNIT;
const RAISE_AMOUNT = 80n * TOKEN_UNIT;

const coder = ethers.AbiCoder.defaultAbiCoder();

function encodeTrade(buyer) {
  return coder.encode(["tuple(address allowedBuyer)"], [[buyer]]);
}

function tradeContext(token, trader, extras = {}) {
  return {
    token,
    trader,
    amount: TOKEN_UNIT,
    isBuy: true,
    timestamp: 1,
    blockNumber: 1,
    remainingForSale: SALE_AMOUNT,
    totalRaised: 0,
    curveQuote: 0,
    proof: "0x",
    ...extras,
  };
}

function asTradeResult(result) {
  return {
    allowed: result.allowed,
    minAmount: result.minAmount,
    maxAmount: result.maxAmount,
    fees: result.fees.map((fee) => ({ recipient: fee.recipient, bps: fee.bps })),
    revertData: result.revertData,
  };
}

function okParams(quoteAddr, buyerAddr) {
  return {
    name: "Sealed Token",
    symbol: "SEAL",
    tokenUri: "",
    maxSupply: MAX_SUPPLY,
    saleAmount: SALE_AMOUNT,
    raiseAmount: RAISE_AMOUNT,
    quoteAsset: quoteAddr,
    tokenSalt: ethers.ZeroHash,
    tokenParams: "0x",
    vaultParams: "0x",
    curveParams: "0x",
    tradeParams: encodeTrade(buyerAddr),
    migrateParams: "0x",
    customDataParams: "0x",
  };
}

describe("Sealed preset modules", function () {
  async function deploySuite() {
    const [deployer, launcher, other] = await ethers.getSigners();
    const quote = await ethers.deployContract("MockERC20");
    const factory = await ethers.deployContract("CloneFactory");
    const core = await ethers.deployContract("MockFourCore", [await quote.getAddress()]);
    const tradeImpl = await ethers.deployContract("SealedTradeModule");
    const validator = await ethers.deployContract("SealedPresetValidator", [await quote.getAddress(), MAX_SUPPLY]);

    async function cloneOf(impl) {
      const implAddr = await impl.getAddress();
      const addr = await factory.clone.staticCall(implAddr);
      await factory.clone(implAddr);
      return addr;
    }

    async function boundTrade(token, buyer) {
      const t = await ethers.getContractAt("SealedTradeModule", await cloneOf(tradeImpl));
      await t.init(token, await core.getAddress(), encodeTrade(buyer), "1.0.0");
      return t;
    }

    return { deployer, launcher, other, quote, core, tradeImpl, validator, boundTrade, cloneOf };
  }

  it("has a stable descriptor and a trade schema", async function () {
    const { tradeImpl } = await deploySuite();
    expect((await tradeImpl.descriptor()).tag).to.equal("module.trade.sealed_launch");
    const schema = await tradeImpl.moduleEncodeSchema();
    expect(schema.kind).to.equal("trade");
    expect(schema.params.length).to.equal(1);
    expect(schema.params[0].name).to.equal("allowedBuyer");
  });

  it("initializes a clone once and rejects the implementation and bad params", async function () {
    const s = await deploySuite();
    const token = ethers.Wallet.createRandom().address;
    const trade = await s.boundTrade(token, s.launcher.address);
    expect(await trade.boundToken()).to.equal(token);
    expect(await trade.allowedBuyer()).to.equal(s.launcher.address);
    expect(await trade.getInitParams()).to.equal(encodeTrade(s.launcher.address));
    await expect(trade.init(token, await s.core.getAddress(), encodeTrade(s.launcher.address), "1.0.0")).to.be.reverted;
    await expect(
      s.tradeImpl.init(token, await s.core.getAddress(), encodeTrade(s.launcher.address), "1.0.0"),
    ).to.be.reverted;

    const fresh = await ethers.getContractAt("SealedTradeModule", await s.cloneOf(s.tradeImpl));
    await expect(fresh.init(token, ethers.ZeroAddress, encodeTrade(s.launcher.address), "1.0.0")).to.be.revertedWith(
      "SealedTrade: zero fourCore",
    );
    await expect(fresh.init(token, await s.core.getAddress(), encodeTrade(ethers.ZeroAddress), "1.0.0")).to.be.revertedWith(
      "SealedTrade: zero buyer",
    );
  });

  it("allows a buy from the launcher and Core accepts the result", async function () {
    const s = await deploySuite();
    const token = ethers.Wallet.createRandom().address;
    const trade = await s.boundTrade(token, s.launcher.address);
    const r = await trade.evaluate(tradeContext(token, s.launcher.address));
    expect(r.allowed).to.equal(true);
    expect(r.revertData).to.equal("0x");
    expect(r.maxAmount).to.equal(SALE_AMOUNT);
    expect(r.fees.length).to.equal(0);
    await expect(s.core.enforceTradeResult(asTradeResult(r))).to.not.be.reverted;
  });

  it("blocks a buy from anyone else with a custom error that Core bubbles up", async function () {
    const s = await deploySuite();
    const token = ethers.Wallet.createRandom().address;
    const trade = await s.boundTrade(token, s.launcher.address);
    const r = await trade.evaluate(tradeContext(token, s.other.address));
    expect(r.allowed).to.equal(false);
    expect(r.revertData).to.equal(
      trade.interface.encodeErrorResult("SealedTradeBuyerNotAllowed", [s.other.address, s.launcher.address]),
    );
    await expect(s.core.enforceTradeResult(asTradeResult(r)))
      .to.be.revertedWithCustomError(trade, "SealedTradeBuyerNotAllowed")
      .withArgs(s.other.address, s.launcher.address);
  });

  it("blocks every sell, even from the launcher", async function () {
    const s = await deploySuite();
    const token = ethers.Wallet.createRandom().address;
    const trade = await s.boundTrade(token, s.launcher.address);
    const r = await trade.evaluate(tradeContext(token, s.launcher.address, { isBuy: false }));
    expect(r.allowed).to.equal(false);
    expect(r.revertData).to.equal(trade.interface.encodeErrorResult("SealedTradeSellDisabled", []));
    await expect(s.core.enforceTradeResult(asTradeResult(r))).to.be.revertedWithCustomError(
      trade,
      "SealedTradeSellDisabled",
    );
  });

  it("rejects a trade for the wrong token", async function () {
    const s = await deploySuite();
    const token = ethers.Wallet.createRandom().address;
    const trade = await s.boundTrade(token, s.launcher.address);
    await expect(
      trade.evaluate(tradeContext(ethers.Wallet.createRandom().address, s.launcher.address)),
    ).to.be.revertedWith("SealedTrade: wrong token");
  });

  it("validator accepts valid params and rejects each broken rule", async function () {
    const s = await deploySuite();
    const quoteAddr = await s.quote.getAddress();
    const buyer = await s.core.getAddress(); // any contract address
    const ok = okParams(quoteAddr, buyer);
    await expect(s.validator.validate(1001, ok)).to.not.be.reverted;

    await expect(s.validator.validate(1001, { ...ok, maxSupply: MAX_SUPPLY - 1n })).to.be.revertedWithCustomError(
      s.validator,
      "BadSupply",
    );
    await expect(s.validator.validate(1001, { ...ok, saleAmount: 0n })).to.be.revertedWithCustomError(
      s.validator,
      "BadSale",
    );
    await expect(s.validator.validate(1001, { ...ok, saleAmount: MAX_SUPPLY + 1n })).to.be.revertedWithCustomError(
      s.validator,
      "BadSale",
    );
    await expect(s.validator.validate(1001, { ...ok, raiseAmount: 0n })).to.be.revertedWithCustomError(
      s.validator,
      "BadRaise",
    );
    await expect(
      s.validator.validate(1001, { ...ok, quoteAsset: ethers.Wallet.createRandom().address }),
    ).to.be.revertedWithCustomError(s.validator, "BadQuote");
    await expect(s.validator.validate(1001, { ...ok, tradeParams: "0x1234" })).to.be.revertedWithCustomError(
      s.validator,
      "BadTradeParams",
    );
    await expect(s.validator.validate(1001, okParams(quoteAddr, s.other.address))).to.be.revertedWithCustomError(
      s.validator,
      "BadBuyer",
    );
    await expect(s.validator.validate(1001, okParams(quoteAddr, ethers.ZeroAddress))).to.be.revertedWithCustomError(
      s.validator,
      "BadBuyer",
    );
  });

  it("a validator with a zero quote asset accepts any quote asset", async function () {
    const s = await deploySuite();
    const any = await ethers.deployContract("SealedPresetValidator", [ethers.ZeroAddress, MAX_SUPPLY]);
    const buyer = await s.core.getAddress();
    await expect(any.validate(1001, okParams(ethers.Wallet.createRandom().address, buyer))).to.not.be.reverted;
  });

  it("the trade module config is 32 bytes, which is what the validator expects", async function () {
    expect(ethers.dataLength(encodeTrade(ethers.Wallet.createRandom().address))).to.equal(32);
  });
});
