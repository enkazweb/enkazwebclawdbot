---
name: base-price-feed
description: Fetch real-time token prices on Base from CoinGecko (by symbol or contract). Use when the agent needs current price, 24h change, or market cap for a token.
---

# Base Price Feed

Get live token prices, 24h change, market cap, and volume from CoinGecko. Supports CoinGecko token ids and Base contract addresses. No API key for free tier.

## Usage

### By token id

```bash
node scripts/price.mjs --token ethereum
node scripts/price.mjs --token bitcoin
node scripts/price.mjs --token base
```

### By Base contract

```bash
node scripts/price.mjs --contract 0x... --chain base
```

### Watch with thresholds (optional)

```bash
node scripts/watch.mjs --token ethereum --interval 300 --alert-above 4000 --alert-below 3000
```

## Output

Plain text summary, e.g.:

```
ethereum (ETH)
 Price: $3,456.78
 24h Change: +2.34%
 Market Cap: $415.2B
```

## API

- **Base URL:** `https://api.coingecko.com/api/v3`
- **Auth:** none (free tier)
- **Rate limit:** ~30 req/min
- **Platform id for Base:** `base`

## Requirements

- Node 18+ (native `fetch`)
