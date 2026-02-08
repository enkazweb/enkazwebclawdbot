---
name: base-balance-guard
description: Monitor Base chain wallet balances (ETH, USDC) and gas levels; alert when gas or balance is low or when claimable fees exceed a threshold. Use when checking agent wallet health or setting up balance alerts.
---

# Base Balance Guard

Monitor one or more Base wallets for ETH balance, USDC, and optional Clanker pending fees. Get alerts when gas is below a minimum or when claimable fees are above a threshold.

## Quick Start

```bash
cd agent-skills/skills/base-balance-guard
node scripts/balance-guard.mjs check

# Alerts only (low gas, claimable fees)
node scripts/balance-guard.mjs alerts

# JSON for cron/scripts
node scripts/balance-guard.mjs check --json
```

## What It Monitors

Per wallet:

- **ETH** — for gas
- **USDC** — stablecoin balance
- **Pending fees** (optional) — e.g. Clanker fee locker claimable amount

## Alerts

- Gas below configured minimum (e.g. 0.005 ETH)
- Claimable fees above threshold (e.g. $10 USD equivalent)

## Configuration

Set wallets and thresholds in the script or via env. Example shape:

```javascript
const WALLETS = {
  main: {
    address: '0x...',
    label: 'Agent Main',
    minGasEth: 0.005,
    checkFees: true,
  },
};
```

## Environment

| Variable | Required | Description |
|----------|----------|-------------|
| `BASE_RPC_URL` | No | Base RPC (default: public Base RPC) |
| `TELEGRAM_BOT_TOKEN` | No | For Telegram alerts |
| `TELEGRAM_CHAT_ID` | No | For Telegram alerts |

## Related Skills

- **base-tx-verify** — Confirm txs before announcing
- **base-lp-watcher** — LP positions and fees

## Dependencies

- `viem` — Base RPC and contract reads
- `dotenv` — optional env loading
