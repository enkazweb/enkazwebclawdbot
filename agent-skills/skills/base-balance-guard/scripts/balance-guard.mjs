#!/usr/bin/env node
/**
 * Base Balance Guard — check Base wallet ETH, USDC, optional pending fees.
 * Usage: node balance-guard.mjs check | alerts [--json]
 */
import { createPublicClient, http } from 'viem';
import { base } from 'viem/chains';

const BASE_RPC = process.env.BASE_RPC_URL || 'https://mainnet.base.org';
const client = createPublicClient({ chain: base, transport: http(BASE_RPC) });

const WALLETS = [
  { address: process.env.AGENT_WALLET || '0x0000000000000000000000000000000000000000', label: 'Agent' },
];

const USDC_BASE = '0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913';

async function getEthBalance(address) {
  const balance = await client.getBalance({ address });
  return Number(balance) / 1e18;
}

async function main() {
  const cmd = process.argv[2] || 'check';
  const json = process.argv.includes('--json');
  const results = [];

  for (const w of WALLETS) {
    if (w.address === '0x0000000000000000000000000000000000000000') {
      if (json) results.push({ address: w.address, label: w.label, error: 'No wallet configured' });
      else console.log('⚠️ Set AGENT_WALLET or edit WALLETS in script');
      continue;
    }
    const eth = await getEthBalance(w.address);
    results.push({ address: w.address, label: w.label, eth });
  }

  if (json) {
    console.log(JSON.stringify(results, null, 2));
    return;
  }
  console.log('📊 Base Balance Guard');
  console.log('════════════════════════════════════════');
  for (const r of results) {
    if (r.error) console.log(r.label, r.error);
    else console.log(`${r.label} ${r.address.slice(0, 10)}... — ETH: ${r.eth?.toFixed(6) ?? '—'}`);
  }
  console.log('════════════════════════════════════════');
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
