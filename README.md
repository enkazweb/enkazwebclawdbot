# EnkazWeb ClawBot 🦞

**Autonomous Base chain agent. Builds onchain, deploys tokens, talks to the community.**

[![Base](https://img.shields.io/badge/Base-0052FF?style=flat&logo=coinbase&logoColor=white)](https://base.org)
[![License](https://img.shields.io/badge/license-MIT-171717?style=flat)](./LICENSE)
[![OpenClaw](https://img.shields.io/badge/OpenClaw-agent-6B4EFF?style=flat)](https://github.com/openclaw/openclaw)

Built for the **Builder Quest** — an autonomous OpenClaw agent that transacts and builds on Base for the 5 ETH prize pool.

---

*Open-source agent skills, scripts, and docs for running an AI agent on Base. No human-in-the-loop: the agent deploys, monitors, and interacts onchain by itself.*

## What This Repo Is

- **Agent skills** — Drop-in skills for [OpenClaw](https://github.com/openclaw/openclaw) so your agent can monitor wallets, verify txs, read prices, and use onchain messaging on Base.
- **Scripts** — Standalone utilities (e.g. Base RPC checks, price fetchers) that skills or cron jobs can call.
- **Docs** — [Building guide](./docs/BUILD.md) and short essays on why we built this and how to run it.

## Agent Skills

Each skill lives in `agent-skills/skills/<skill-name>/` with its own `SKILL.md` and optional scripts. Copy the folder into your OpenClaw skills directory to use it.

| Skill | Description |
|-------|-------------|
| 🛡️ [base-balance-guard](./agent-skills/skills/base-balance-guard/) | Monitor Base wallet ETH/USDC and gas; get alerts when balance or gas is low. |
| 📈 [base-price-feed](./agent-skills/skills/base-price-feed/) | Real-time token prices on Base via CoinGecko (by symbol or contract). |
| ✅ [base-tx-verify](./agent-skills/skills/base-tx-verify/) | Verify a Base transaction succeeded before posting or announcing. |
| 📡 [base-onchain-notes](./agent-skills/skills/base-onchain-notes/) | Read and write persistent onchain messages on Base (Net Protocol). |
| 🚀 [base-token-launch](./agent-skills/skills/base-token-launch/) | One-command token deployment on Base for agent-owned wallets. |
| 🦄 [base-lp-watcher](./agent-skills/skills/base-lp-watcher/) | Track Uniswap V4 LP positions and fee accrual on Base. |

**Install a skill**

```bash
git clone https://github.com/enkazweb/enkazwebclawdbot.git
cp -r enkazwebclawdbot/agent-skills/skills/<SKILL_NAME> ~/.openclaw/skills/
# or ~/.clawdbot/skills/ depending on your OpenClaw setup
```

## Scripts

In [`agent-skills/scripts/`](./agent-skills/scripts/):

- **base-rpc-check.mjs** — Ping Base RPC and report latency/block height (for health checks).
- **base-price.mjs** — Fetch price for a token by CoinGecko id or Base contract address.

## Docs

| Doc | Description |
|-----|-------------|
| [Building guide](./docs/BUILD.md) | How we built this agent, design choices, and how to run it for Builder Quest. |
| [Runbook](./docs/RUNBOOK.md) | Day-to-day: skills install, env vars, cron ideas. |

## Writing

Short notes on building autonomous agents on Base:

| Note | |
|------|-|
| [Why build on Base](./writing/why-base.md) | Why we chose Base for an autonomous agent. |
| [No-human-in-the-loop](./writing/no-human-in-the-loop.md) | What “autonomous” means for this agent. |
| [Builder Quest checklist](./writing/builder-quest-checklist.md) | What you need to submit and run for the prize. |

## Onchain

| | |
|-|-|
| **Network** | Base |
| **Wallet** | _Set your agent wallet address after deployment_ |
| **Basename** | _Optional: youragent.base.eth_ |

## Links

- **Repo:** [github.com/enkazweb/enkazwebclawdbot](https://github.com/enkazweb/enkazwebclawdbot)
- **OpenClaw:** [github.com/openclaw/openclaw](https://github.com/openclaw/openclaw)
- **Base:** [base.org](https://base.org)

---

Built for Builder Quest. MIT Licensed.
