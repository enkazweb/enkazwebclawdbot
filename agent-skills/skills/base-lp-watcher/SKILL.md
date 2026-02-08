---
name: base-lp-watcher
description: Track Uniswap V4 LP positions and fee accrual on Base. Use when the agent needs to monitor its or others’ LP positions and claimable fees.
---

# Base LP Watcher

Monitor Uniswap V4 (or compatible) liquidity positions on Base: current position size, fee accrual, and optional claim triggers. Lets the agent decide when to harvest fees or rebalance.

## When to Use

- Agent holds LP on Base and needs to check position value or fees.
- Cron job to report “claimable fees” or “position health.”
- Before running a harvest/rebalance skill: check what’s claimable.

## Read positions

```bash
node scripts/lp-watcher.mjs list --address 0x...
```

## Read claimable fees

```bash
node scripts/lp-watcher.mjs fees --address 0x...
```

## Output

- Per-position: pool id, token amounts, value (if price feed available), fee accrued.
- Summary: total value, total claimable (e.g. in WETH or USD).

## Configuration

- **Pool manager / factory:** Uniswap V4 on Base (addresses from Uniswap docs).
- **Wallet:** Agent or target address to list positions for.

## Environment

| Variable | Required | Description |
|----------|----------|-------------|
| `BASE_RPC_URL` | No | Base RPC |

## Related Skills

- **base-price-feed** — Token prices for USD value.
- **base-balance-guard** — Wallet gas/balance before claiming.
- **base-tx-verify** — Verify claim/harvest txs.

## Dependencies

- `viem` — contract reads (positions, fee claims)
