import fs from 'fs';
import { createWalletClient, createPublicClient, http, parseEther, formatEther, defineChain, toHex } from 'viem';
import { privateKeyToAccount, generatePrivateKey } from 'viem/accounts';
const env = Object.fromEntries(fs.readFileSync('.env','utf8').split('\n').filter(l=>l.includes('=')).map(l=>[l.slice(0,l.indexOf('=')).trim(), l.slice(l.indexOf('=')+1).trim()]));
const RPC = env.RPC_URL || 'https://data-seed-prebsc-1-s1.bnbchain.org:8545';
const pc = createPublicClient({ transport: http(RPC), pollingInterval: 1500 });
const cid = await pc.getChainId();
if (cid !== 97 && env.ALLOW_LOCAL !== '1') throw new Error(`Refusing: chain id ${cid} is not BSC testnet (97)`);
const chain = defineChain({ id: cid, name: 'bsc-testnet', nativeCurrency: { name: 'tBNB', symbol: 'tBNB', decimals: 18 }, rpcUrls: { default: { http: [RPC] } } });
const dep = JSON.parse(fs.readFileSync(`deployments/chain-${cid}.json`));
const sl = JSON.parse(fs.readFileSync('build/SealedLaunch.json')), tok = JSON.parse(fs.readFileSync('build/MockERC20.json'));
const L = dep.launch, T = dep.token;
const deployer = privateKeyToAccount(env.PRIVATE_KEY);
const wcOf = (a) => createWalletClient({ account: a, chain, transport: http(RPC) });
const gp = async () => await pc.getGasPrice();
const sleep = (ms) => new Promise(r => setTimeout(r, ms));
const log = { chainId: cid, version: 'sealed-v2', launch: L, token: T, txs: {} };
const ok = async (h, l) => { const r = await pc.waitForTransactionReceipt({ hash: h }); if (r.status !== 'success') throw new Error(l + ' failed'); console.log('OK', l, h); log.txs[l] = h; return r; };
const waitChain = async (ts, label) => { process.stdout.write(`Waiting for ${label}`); while ((await pc.getBlock()).timestamp < BigInt(ts) + 2n) { process.stdout.write('.'); await sleep(3000); } console.log(' done'); };
const rd = (fn, args = []) => pc.readContract({ address: L, abi: sl.abi, functionName: fn, args });
const [price, deposit, maxBid, commitEnd, revealEnd] = [await rd('price'), await rd('deposit'), await rd('maxBid'), await rd('commitEnd'), await rd('revealEnd')];
if ((await pc.getBlock()).timestamp >= commitEnd) throw new Error('Commit window already closed. Run deploy.mjs again, then demo.mjs.');
const names = ['Bob', 'Cara', 'Dan', 'Eli'], amounts = [600n, 500n, 400n, 300n]; // Eli never reveals
if (amounts.some(a => a > maxBid)) throw new Error('A demo amount is above the per-wallet maxBid of ' + maxBid);
const wf = 'demo-wallets.json';
const keys = fs.existsSync(wf) ? JSON.parse(fs.readFileSync(wf)) : names.map(() => generatePrivateKey());
fs.writeFileSync(wf, JSON.stringify(keys), { mode: 0o600 });
const accts = keys.map(privateKeyToAccount);
const fundings = [parseEther('0.07'), parseEther('0.06'), parseEther('0.05'), parseEther('0.008')];
const dbal = await pc.getBalance({ address: deployer.address });
console.log('Deployer balance', formatEther(dbal), 'tBNB; needs about 0.2');
for (let i = 0; i < 4; i++) {
  const b = await pc.getBalance({ address: accts[i].address }); if (b >= fundings[i]) continue;
  await ok(await wcOf(deployer).sendTransaction({ to: accts[i].address, value: fundings[i] - b, type: 'legacy', gasPrice: await gp() }), `fund ${names[i]}`);
}
const salts = [];
for (let i = 0; i < 4; i++) {
  const salt = toHex(crypto.getRandomValues(new Uint8Array(32))); salts.push(salt);
  const h = await rd('commitmentOf', [accts[i].address, amounts[i], salt]);
  await ok(await wcOf(accts[i]).writeContract({ address: L, abi: sl.abi, functionName: 'commit', args: [h], value: deposit, type: 'legacy', gasPrice: await gp() }), `commit ${names[i]}`);
}
console.log('All 4 committed. Amounts are hidden onchain until reveal.');
await waitChain(commitEnd, 'reveal window');
for (let i = 0; i < 3; i++) await ok(await wcOf(accts[i]).writeContract({ address: L, abi: sl.abi, functionName: 'reveal', args: [amounts[i], salts[i]], value: amounts[i] * price, type: 'legacy', gasPrice: await gp() }), `reveal ${names[i]} (${amounts[i]})`);
console.log('Eli does not reveal (deposit will be forfeited).');
await waitChain(revealEnd, 'end of reveal window');
await ok(await wcOf(deployer).writeContract({ address: L, abi: sl.abi, functionName: 'settle', type: 'legacy', gasPrice: await gp() }), 'settle');
log.totalDemand = String(await rd('totalDemand'));
log.results = {};
for (let i = 0; i < 3; i++) {
  await ok(await wcOf(accts[i]).writeContract({ address: L, abi: sl.abi, functionName: 'claim', type: 'legacy', gasPrice: await gp() }), `claim ${names[i]}`);
  const tokens = await pc.readContract({ address: T, abi: tok.abi, functionName: 'balanceOf', args: [accts[i].address] });
  log.results[names[i]] = { demand: String(amounts[i]), allocatedTokens: String(tokens / 10n ** 18n) };
}
await ok(await wcOf(deployer).writeContract({ address: L, abi: sl.abi, functionName: 'withdrawCreator', type: 'legacy', gasPrice: await gp() }), 'creator withdraw proceeds + forfeited deposit');
// v2: once every revealer has claimed, the creator recovers the rounding dust
await ok(await wcOf(deployer).writeContract({ address: L, abi: sl.abi, functionName: 'sweepDust', type: 'legacy', gasPrice: await gp() }), 'creator sweeps rounding dust');
const left = await pc.readContract({ address: T, abi: tok.abi, functionName: 'balanceOf', args: [L] });
log.tokensLeftInContract = String(left);
console.log('\nTotal demand:', log.totalDemand, '| supply 1000 | tokens left in contract:', String(left));
console.table(log.results);
fs.writeFileSync(`deployments/demo-run-${cid}.json`, JSON.stringify(log, null, 2));
console.log('Saved deployments/demo-run-' + cid + '.json');
if (cid === 97) console.log('Explorer: https://testnet.bscscan.com/address/' + L);
