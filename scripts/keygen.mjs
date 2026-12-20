import fs from 'fs';
import { generatePrivateKey, privateKeyToAccount } from 'viem/accounts';
const has = fs.existsSync('.env') && /PRIVATE_KEY=0x/.test(fs.readFileSync('.env','utf8'));
if (has) {
  const k = fs.readFileSync('.env','utf8').match(/PRIVATE_KEY=(0x[0-9a-fA-F]+)/)[1];
  console.log('.env already has a key. Not overwriting.');
  console.log('Deployer address:', privateKeyToAccount(k).address);
} else {
  const k = generatePrivateKey();
  fs.writeFileSync('.env', `PRIVATE_KEY=${k}\n`, { mode: 0o600 });
  console.log('New TESTNET-ONLY key saved to .env (never share this file).');
  console.log('Deployer address:', privateKeyToAccount(k).address);
}
