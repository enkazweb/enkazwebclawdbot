#!/usr/bin/env node
/**
 * Base LP Watcher — list Uniswap V4 LP positions / fees on Base (stub).
 * Usage: node lp-watcher.mjs list --address 0x... | node lp-watcher.mjs fees --address 0x...
 */
import { createPublicClient, http } from 'viem';
import { base } from 'viem/chains';

const BASE_RPC = process.env.BASE_RPC_URL || 'https://mainnet.base.org';
const client = createPublicClient({ chain: base, transport: http(BASE_RPC) });

const cmd = process.argv[2];
const address = process.argv.find((a, i) => process.argv[i - 1] === '--address');
if (!address) {
  console.error('Usage: node lp-watcher.mjs list|fees --address 0x...');
  process.exit(1);
}

async function main() {
  const balance = await client.getBalance({ address });
  if (cmd === 'list') {
    console.log('LP positions for', address, '— wire to Uniswap V4 pool manager on Base');
    console.log('Wallet ETH:', Number(balance) / 1e18);
  } else if (cmd === 'fees') {
    console.log('Claimable fees for', address, '— wire to pool fee contracts');
  } else {
    console.error('Unknown command. Use list or fees.');
    process.exit(1);
  }
}

main().catch((e) => {
  console.error(e.message);
  process.exit(1);
});
