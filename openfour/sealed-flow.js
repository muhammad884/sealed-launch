// Full Sealed-Launch flow against the REAL OpenFour Core on a developer-owned local fork.
// Copied into openfour-docs/developer/startup/scripts/ by the openfour-fork workflow.
// Run: PRESET=sealed npx hardhat run scripts/sealed-flow.js --network bsctestnet
const path = require("path");
const hre = require("hardhat");
const { ethers } = hre;
const { connectFork, loadRegistration, ERC20_ABI, VAULT_ABI, outDir, writeJson } = require("./lib/demo");
const { encodeCreateArgs, fetchPresetSchemas, flattenCreateForm } = require("./lib/schema");
const { loadPreset } = require("./lib/preset");

const UNIT = 10n ** 18n;
const CURVE_PRICE_WEI = 10n ** 14n; // 0.0001 per token: same as create.curve.fixedPrice in sealed.json
const SEALED_PRICE_WEI = 2n * 10n ** 14n; // 0.0002 per token: twice the curve price, so curve cost plus fees fits
const MIN_SPEND_BPS = 5000n; // the buy must spend at least 50% of the raise (the curve price is half the sealed price)
const DEPOSIT = 10n ** 15n;
const MAX_BID = 800n;
const SUPPLY = 1000n;
const coder = ethers.AbiCoder.defaultAbiCoder();
const json = (v) => JSON.stringify(v, (_k, x) => (typeof x === "bigint" ? x.toString() : x), 2);
const step = (s) => console.log(`\n=== ${s}`);

function explain(e, ifaces) {
  const out = { message: e.shortMessage || e.message };
  const data = e.data || (e.error && e.error.data) || (e.info && e.info.error && e.info.error.data);
  if (typeof data === "string" && data !== "0x") {
    out.data = data.slice(0, 220);
    for (const i of ifaces) {
      try {
        const p = i.parseError(data);
        if (p) {
          out.decoded = `${p.name}(${p.args.map(String).join(", ")})`;
          break;
        }
      } catch (_) {
        /* not this interface */
      }
    }
  }
  return out;
}

// Same digest as signCreate in lib/demo.js, but for a contract caller (the launcher), not the signer's own address.
async function signCreateFor(signer, chainId, caller, createArgs) {
  const payload = ethers.solidityPacked(
    ["string", "uint256", "address", "bytes32"],
    ["createOpenFourToken", chainId, caller, ethers.keccak256(createArgs)],
  );
  const digest = ethers.keccak256(payload);
  return signer.signMessage(ethers.getBytes(digest));
}

async function main() {
  const { preset, slug } = loadPreset();
  const ctx = await connectFork(hre);
  const { signer, chainId, core, tools, addresses, overrides } = ctx;
  const provider = hre.ethers.provider;
  const { registration } = loadRegistration(slug);
  const presetId = BigInt(registration.presetId);
  const wbnb = ethers.getAddress(addresses.wbnb);
  const pinnedMaxSupply = ethers.parseUnits(preset.create.maxSupply, 18);
  const nowTs = async () => Number((await provider.getBlock("latest")).timestamp);
  const warpTo = async (target) => {
    const t = await nowTs();
    if (t < target) await provider.send("evm_increaseTime", [target - t + 1]);
    await provider.send("evm_mine", []);
  };

  step("Deploy the launcher and the rail");
  const metaHash = ethers.keccak256(coder.encode(["string", "string"], [preset.create.name, preset.create.symbol]));
  const Launcher = await ethers.getContractFactory("OpenFourLauncher", signer);
  const launcher = await Launcher.deploy(
    addresses.core, signer.address, presetId, pinnedMaxSupply, wbnb, metaHash, MIN_SPEND_BPS, overrides,
  );
  await launcher.waitForDeployment();
  const launcherAddr = await launcher.getAddress();
  const t0 = await nowTs();
  const commitEnd = BigInt(t0 + 3600);
  const revealEnd = commitEnd + 3600n;
  const Rail = await ethers.getContractFactory("SealedRail", signer);
  const rail = await Rail.deploy([launcherAddr, SUPPLY, SEALED_PRICE_WEI, DEPOSIT, MAX_BID, commitEnd, revealEnd], overrides);
  await rail.waitForDeployment();
  const railAddr = await rail.getAddress();
  await (await launcher.bindRail(railAddr, overrides)).wait();
  console.log({ launcher: launcherAddr, rail: railAddr, presetId: presetId.toString(), quote: wbnb });

  step("Fund two bidders and commit (600 and 500 tokens, supply 1000)");
  const mk = (amt) => ({
    w: ethers.Wallet.createRandom().connect(provider),
    amt,
    salt: ethers.hexlify(ethers.randomBytes(32)),
  });
  const bids = [mk(600n), mk(500n)];
  for (const b of bids) {
    await (await signer.sendTransaction({ to: b.w.address, value: ethers.parseEther("1"), ...overrides })).wait();
    const h = await rail.commitmentOf(b.w.address, b.amt, b.salt);
    await (await rail.connect(b.w).commit(h, { value: DEPOSIT, ...overrides })).wait();
  }

  step("Skip to the reveal window, reveal, skip to the end, settle");
  await warpTo(Number(commitEnd));
  for (const b of bids) {
    await (await rail.connect(b.w).reveal(b.amt, b.salt, { value: b.amt * SEALED_PRICE_WEI, ...overrides })).wait();
  }
  await warpTo(Number(revealEnd));
  await (await rail.settle(overrides)).wait();
  const sold = await rail.sold();
  console.log({ totalDemand: (await rail.totalDemand()).toString(), sold: sold.toString() });

  step("Build and sign the creation request (the caller is the launcher)");
  const create = JSON.parse(JSON.stringify(preset.create));
  create.saleAmount = sold.toString();
  create.raiseAmount = ethers.formatUnits(sold * CURVE_PRICE_WEI, 18);
  create.trade.allowedBuyer = launcherAddr;
  const form = flattenCreateForm(create, {});
  const schemas = await fetchPresetSchemas(tools, presetId);
  const validTimestamp = BigInt(await nowTs()) + 3600n;
  const createArgs = encodeCreateArgs({
    requestId: BigInt(Date.now()),
    presetId,
    validTimestamp,
    createFee: 0n,
    presaleQuote: 0n,
    quoteAsset: wbnb,
    form,
    schemas,
  });
  const signature = await signCreateFor(signer, chainId, launcherAddr, createArgs);
  const data = coder.encode(["bytes", "bytes", "uint256"], [createArgs, signature, 0n]);
  const ifaces = [launcher.interface, rail.interface];

  step("Precheck: can the launcher create the token through Core?");
  try {
    await core.createToken.staticCall(createArgs, signature, { from: launcherAddr });
    console.log("createToken precheck: OK");
  } catch (e) {
    console.log("createToken precheck FAILED:", json(explain(e, ifaces)));
  }

  step("Finalize: launcher creates the token through Core and buys the whole sale");
  try {
    await rail.finalize.staticCall(data);
    console.log("finalize precheck: OK");
  } catch (e) {
    console.log("finalize precheck FAILED:", json(explain(e, ifaces)));
    throw e;
  }
  const rec = await (await rail.finalize(data, { gasLimit: 25_000_000n, ...overrides })).wait();
  if (!rec || rec.status !== 1) throw new Error("finalize failed");
  const token = await rail.token();
  const runtime = await core.tokens(token);
  const vault = await ethers.getContractAt(VAULT_ABI, runtime.vault);
  console.log({
    token,
    creator: runtime.creator,
    exists: runtime.exists,
    saleAmount: runtime.saleAmount.toString(),
    tokensReceivedByRail: (await rail.tokensReceived()).toString(),
    vaultRemainingForSale: (await vault.remainingForSale()).toString(),
    vaultPhase: Number(await vault.phase()),
  });
  if (!runtime.exists) throw new Error("Core has no record of the token");
  if (runtime.creator.toLowerCase() !== launcherAddr.toLowerCase()) throw new Error("unexpected token creator");

  step("Bidders claim");
  const tok = await ethers.getContractAt(ERC20_ABI, token);
  let total = 0n;
  const results = [];
  for (const b of bids) {
    await (await rail.connect(b.w).claim(overrides)).wait();
    const bal = await tok.balanceOf(b.w.address);
    const expected = await rail.tokensOf(b.amt);
    if (bal !== expected) throw new Error(`token balance ${bal} differs from the rail's allocation ${expected}`);
    total += bal;
    results.push({ bid: b.amt.toString(), tokens: bal.toString(), tokensWhole: (bal / UNIT).toString() });
  }
  if (total > sold * UNIT) throw new Error("allocated more than the sale");
  console.table(results);

  step("Creator sweeps rounding dust");
  try {
    await (await rail.sweepDust(overrides)).wait();
    console.log("dust swept");
  } catch (e) {
    console.log("sweepDust skipped:", json(explain(e, ifaces)));
  }

  writeJson(path.join(outDir(), "sealed-flow-result.json"), {
    chainId,
    presetId: presetId.toString(),
    launcher: launcherAddr,
    rail: railAddr,
    token,
    sold: sold.toString(),
    results,
  });
  console.log("\nSEALED FLOW OK");
}

main().catch((err) => {
  console.error("\nSEALED FLOW FAILED:", json(explain(err, [])), "\n", err);
  process.exit(1);
});
