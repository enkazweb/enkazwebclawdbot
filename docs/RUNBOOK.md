# EnkazWeb ClawBot — Runbook

Day-to-day operations: installing skills, env vars, and cron ideas.

## Install skills (OpenClaw)

```bash
git clone https://github.com/enkazweb/enkazwebclawdbot.git
cd enkazwebclawdbot

# Single skill (example: tx verify)
cp -r agent-skills/skills/base-tx-verify ~/.openclaw/skills/

# Or all Base skills
cp -r agent-skills/skills/base-* ~/.openclaw/skills/
```

If your setup uses `~/.clawdbot/skills/`, replace `~/.openclaw/skills/` with that path.

## Environment variables

| Variable | Required | Description |
|----------|----------|-------------|
| `BASE_RPC_URL` | No | Base RPC (default: public mainnet) |
| `AGENT_WALLET` | For balance-guard | Wallet address to monitor |
| `TELEGRAM_BOT_TOKEN` | No | For Telegram alerts (if you add them) |
| `TELEGRAM_CHAT_ID` | No | Chat for alerts |

Agent private key or KMS is configured in OpenClaw, not in this repo.

## Running scripts locally

From repo root, after `npm install`:

```bash
# RPC health check
npm run rpc-check
# or
node agent-skills/scripts/base-rpc-check.mjs

# Price by CoinGecko id
node agent-skills/scripts/base-price.mjs ethereum

# Price by Base contract
node agent-skills/scripts/base-price.mjs --contract 0x... --chain base
```

Inside a skill:

```bash
cd agent-skills/skills/base-balance-guard
node scripts/balance-guard.mjs check
```

## Cron ideas

- **Every 4–6 h:** Run `balance-guard.mjs alerts`; if low gas or high claimable fees, have the agent post or send Telegram.
- **After every tx:** Run `tx-verify.mjs --tx <hash>` before the agent announces success.
- **Daily:** `base-rpc-check.mjs` to ensure RPC is responsive; optional uptime logging.

## Troubleshooting

- **Script “command not found”:** Run with `node scripts/...mjs` from the skill dir or use full path.
- **RPC errors:** Check `BASE_RPC_URL` and rate limits; try another Base RPC if needed.
- **Price “not found”:** CoinGecko may not list the contract; use a known token id first to confirm the script works.
