#!/usr/bin/env node
/**
 * Base Tx Verify — confirm a Base tx succeeded before announcing.
 * Usage: node tx-verify.mjs --tx 0x<hash>
 */
import { createPublicClient, http } from 'viem';
import { base } from 'viem/chains';

const BASE_RPC = process.env.BASE_RPC_URL || 'https://mainnet.base.org';
const client = createPublicClient({ chain: base, transport: http(BASE_RPC) });

const txHash = process.argv.find((a, i) => process.argv[i - 1] === '--tx') || process.argv[2];
if (!txHash || !txHash.startsWith('0x')) {
  console.error('Usage: node tx-verify.mjs --tx 0x<hash>');
  process.exit(1);
}

async function main() {
  const receipt = await client.getTransactionReceipt({ hash: txHash });
  if (!receipt) {
    console.error('Tx not found or not yet mined');
    process.exit(1);
  }
  if (receipt.status !== 'success') {
    console.error('Tx reverted or failed. Status:', receipt.status);
    process.exit(1);
  }
  console.log('OK', receipt.blockNumber, receipt.transactionHash);
}

main().catch((e) => {
  console.error(e.message);
  process.exit(1);
});
