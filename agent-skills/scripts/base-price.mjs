#!/usr/bin/env node
/**
 * Standalone Base price fetcher — CoinGecko token id or Base contract.
 * Usage: node base-price.mjs ethereum | node base-price.mjs --contract 0x... --chain base
 */
const id = process.argv[2];
const contract = process.argv.find((a, i) => process.argv[i - 1] === '--contract');
const chain = process.argv.find((a, i) => process.argv[i - 1] === '--chain') || 'base';

async function run() {
  if (contract) {
    const res = await fetch(
      `https://api.coingecko.com/api/v3/simple/token_price/${chain}?contract_addresses=${contract}&vs_currencies=usd`
    );
    const data = await res.json();
    const t = data[contract.toLowerCase()];
    console.log(t ? t.usd : 'not found');
    return;
  }
  const tokenId = id || 'ethereum';
  const res = await fetch(
    `https://api.coingecko.com/api/v3/simple/price?ids=${tokenId}&vs_currencies=usd`
  );
  const data = await res.json();
  console.log(data[tokenId] ? data[tokenId].usd : 'not found');
}

run().catch((e) => {
  console.error(e.message);
  process.exit(1);
});
