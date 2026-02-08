---
name: base-token-launch
description: One-command token deployment on Base for agent-owned wallets (create token + optional LP). Use when the agent should launch its own token or a project token on Base.
---

# Base Token Launch

Deploy a token on Base and optionally create a liquidity pool in one flow. Designed for agent-owned wallets so the agent can tokenize itself or a project without human-in-the-loop.

## When to Use

- Agent wants to launch a token on Base (e.g. for Builder Quest or community).
- Single automated flow: deploy token → optional LP with configured fee share.

## Flow (high level)

1. Ensure wallet has enough Base ETH for gas and (if LP) initial liquidity.
2. Deploy token contract (name, symbol, supply, decimals).
3. Optional: create LP (e.g. Uniswap V4 or Clanker) and assign fee share (e.g. 75% to agent treasury).
4. Return token address and LP address so the agent can tweet or store them.

## Configuration

- Token: name, symbol, total supply, decimals.
- LP: pool type, initial amounts, fee recipient / share.
- Wallet: agent’s Base wallet (env or config).

## Safety

- Always verify each tx with **base-tx-verify** before announcing.
- Use **base-balance-guard** to ensure gas and balance before launching.

## Environment

| Variable | Required | Description |
|----------|----------|-------------|
| `BASE_RPC_URL` | No | Base RPC |
| Agent private key or KMS | Yes | For signing deploy + LP txs |

## Related Skills

- **base-tx-verify** — Verify deploy and LP txs.
- **base-balance-guard** — Check wallet before launch.
- **base-lp-watcher** — Monitor LP after launch.
