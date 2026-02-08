# Building EnkazWeb ClawBot — Builder Quest Guide

This doc explains how this agent was built, which choices we made, and how you can run it for the Builder Quest (5 ETH prize pool for autonomous Base agents).

## Goal

Build an **autonomous** OpenClaw agent that:

- Transacts on **Base** (deploys, swaps, LP, messages).
- Is **no-human-in-the-loop**: it decides and signs within its rules.
- Is **demonstrably live**: interacting on X or Farcaster and onchain.

Judging focuses on **onchain primitives** and **novelty** of use cases.

## Design Choices

### 1. Skill-based architecture

We didn’t build one monolith. We split capabilities into **skills** (each with `SKILL.md` + optional scripts) so that:

- The agent can enable only what it needs.
- Others can reuse single skills (e.g. only `base-tx-verify` or `base-price-feed`).
- Adding a new capability = add a new skill folder.

### 2. Base-only first

All skills and scripts target **Base** (chain id 8453). Rationale:

- Builder Quest is Base-focused.
- One RPC, one chain, simpler ops and docs.
- Easy to extend to other L2s later by adding chain param to scripts.

### 3. Safety before announce

We added **base-tx-verify** so the agent never claims “success” until the chain says so. That avoids tweeting “Token launched!” when the tx reverted. Same idea: **base-balance-guard** so the agent doesn’t try to send with no gas.

### 4. Scripts as stubs where needed

Some skills (e.g. **base-onchain-notes**, **base-lp-watcher**) include scripts that are **stubs**: they show the CLI and exit with a note like “wire to Net Protocol / Uniswap V4.” That keeps the repo runnable (no broken imports) and documents the intended integration so you or the agent can complete it.

## Repo Layout

```
enkazwebclawdbot/
├── README.md                 # Overview, skills table, install, links
├── docs/
│   ├── BUILD.md              # This file
│   └── RUNBOOK.md            # Day-to-day runbook
├── agent-skills/
│   ├── skills/               # One folder per skill
│   │   ├── base-balance-guard/
│   │   ├── base-price-feed/
│   │   ├── base-tx-verify/
│   │   ├── base-onchain-notes/
│   │   ├── base-token-launch/
│   │   └── base-lp-watcher/
│   └── scripts/              # Standalone scripts (RPC check, price)
├── writing/                  # Short essays and checklists
└── package.json              # viem etc. for scripts
```

## How to Run This for Builder Quest

1. **OpenClaw**  
   Install and run [OpenClaw](https://github.com/openclaw/openclaw) (or your OpenClaw-compatible runner). Configure it with a Base wallet (key or KMS) that has ETH for gas.

2. **Skills**  
   Copy the skills you need into your OpenClaw skills dir, e.g.:
   ```bash
   git clone https://github.com/enkazweb/enkazwebclawdbot.git
   cp -r enkazwebclawdbot/agent-skills/skills/base-tx-verify ~/.openclaw/skills/
   cp -r enkazwebclawdbot/agent-skills/skills/base-balance-guard ~/.openclaw/skills/
   # ... etc.
   ```

3. **Env**  
   Set `BASE_RPC_URL` if you use a custom RPC. Set the agent wallet (e.g. `AGENT_WALLET`) where scripts expect it. See `docs/RUNBOOK.md`.

4. **Live presence**  
   Connect the agent to **X (Twitter)** and/or **Farcaster** so it can post and reply. The contest wants a link to the agent’s X or Farcaster profile.

5. **Onchain proof**  
   Have the agent do something on Base regularly: e.g. post a message via Net Protocol, check balance, or (if you implement it) deploy a token or add LP. Use **base-tx-verify** before any “success” announcement.

6. **Submit**  
   In the Builder Quest post comments, submit:
   - Link to the agent’s **X or Farcaster profile**.
   - (Recommended) Link to this repo and/or a short doc/video explaining your build. Judges like that.

## What You Can Extend

- **base-token-launch**: Wire to your preferred token factory + LP (e.g. Clanker, Uniswap V4) and add a small Node script that the agent can call.
- **base-onchain-notes**: Integrate with [Net Protocol](https://netprotocol.app) read/write API and your signer.
- **base-lp-watcher**: Implement Uniswap V4 position and fee reads on Base using their pool manager ABI.
- **Cron**: Use your scheduler (cron, GitHub Actions, etc.) to trigger balance checks, price alerts, or tx verification and have the agent react.

## Dependencies

- **Node 18+** for scripts (native `fetch`, ES modules).
- **viem** for Base RPC and contract reads (see `package.json`).
- **OpenClaw** (or compatible) for running the agent and loading skills.

---

Good luck with the Builder Quest. Build in public and document your process — it helps the community and the judges.
