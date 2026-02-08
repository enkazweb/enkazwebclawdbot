#!/usr/bin/env node
/**
 * Base Price Feed — fetch token price from CoinGecko (id or Base contract).
 * Usage: node price.mjs --token ethereum | node price.mjs --contract 0x... --chain base
 */
const tokenId = process.argv.find((a, i) => process.argv[i - 1] === '--token') || 'ethereum';
const contract = process.argv.find((a, i) => process.argv[i - 1] === '--contract');
const chain = process.argv.find((a, i) => process.argv[i - 1] === '--chain') || 'base';

async function byId(id) {
  const res = await fetch(
    `https://api.coingecko.com/api/v3/simple/price?ids=${id}&vs_currencies=usd&include_24hr_change=true&include_market_cap=true`
  );
  const data = await res.json();
  const t = data[id];
  if (!t) throw new Error(`Token ${id} not found`);
  return { price: t.usd, change24h: t.usd_24h_change, marketCap: t.usd_market_cap };
}

async function byContract(addr, chainId) {
  const res = await fetch(
    `https://api.coingecko.com/api/v3/simple/token_price/${chainId}?contract_addresses=${addr}&vs_currencies=usd&include_24hr_change=true`
  );
  const data = await res.json();
  const key = addr.toLowerCase();
  const t = data[key];
  if (!t) throw new Error(`Contract ${addr} on ${chainId} not found`);
  return { price: t.usd, change24h: t.usd_24h_change };
}

async function main() {
  let out;
  if (contract) out = await byContract(contract, chain);
  else out = await byId(tokenId);
  console.log(tokenId || contract, 'USD:', out.price, '24h:', out.change24h != null ? out.change24h + '%' : '—');
}

main().catch((e) => {
  console.error(e.message);
  process.exit(1);
});
