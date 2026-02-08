# EnkazWeb ClawBot — Agent Skills

OpenClaw-compatible skills for Base chain. Each skill is a folder with `SKILL.md` and optional `scripts/`.

## Skills

| Skill | Description |
|-------|-------------|
| [base-balance-guard](./base-balance-guard/) | Monitor Base wallet balances and gas; alerts when low. |
| [base-price-feed](./base-price-feed/) | Real-time token prices on Base (CoinGecko). |
| [base-tx-verify](./base-tx-verify/) | Verify Base tx success before announcing. |
| [base-onchain-notes](./base-onchain-notes/) | Read/write persistent onchain messages (Net Protocol). |
| [base-token-launch](./base-token-launch/) | One-command token deploy (+ optional LP) on Base. |
| [base-lp-watcher](./base-lp-watcher/) | Track Uniswap V4 LP positions and fees on Base. |

## Install

```bash
git clone https://github.com/enkazweb/enkazwebclawdbot.git
cp -r enkazwebclawdbot/agent-skills/skills/<SKILL_NAME> ~/.openclaw/skills/
# or ~/.clawdbot/skills/ per your setup
```

## Structure

```
skill-name/
├── SKILL.md      # Instructions + when to use
├── scripts/      # Optional runnable scripts
└── README.md     # Optional human-facing doc
```

## Categories

- **Treasury & safety:** base-balance-guard, base-tx-verify  
- **Data & feeds:** base-price-feed, base-onchain-notes  
- **Deploy & LP:** base-token-launch, base-lp-watcher  
