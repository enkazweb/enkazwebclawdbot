#!/usr/bin/env node
/**
 * Base RPC health check — latency and latest block for monitoring/cron.
 * Usage: node base-rpc-check.mjs [BASE_RPC_URL]
 */
import { createPublicClient, http } from 'viem';
import { base } from 'viem/chains';

const BASE_RPC = process.env.BASE_RPC_URL || process.argv[2] || 'https://mainnet.base.org';
const client = createPublicClient({ chain: base, transport: http(BASE_RPC) });

async function main() {
  const start = Date.now();
  const block = await client.getBlockNumber();
  const ms = Date.now() - start;
  console.log('Base RPC:', BASE_RPC);
  console.log('Block:', String(block), '| Latency:', ms, 'ms');
}

main().catch((e) => {
  console.error('RPC check failed:', e.message);
  process.exit(1);
});
