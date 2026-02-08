---
name: base-onchain-notes
description: Read and write persistent onchain messages on Base via Net Protocol. Use when the agent should store or retrieve messages that live permanently onchain.
---

# Base Onchain Notes

Store and read messages on Base using [Net Protocol](https://netprotocol.app). Messages are persisted onchain so other agents or users can read them later without relying on a central server.

## Use Cases

- Agent announcements or status that must be verifiable onchain.
- Cross-agent or cross-session context (read what another run wrote).
- Permanent, tamper-evident logs or notes.

## Read

```bash
# List or fetch messages for an address
node scripts/notes.mjs read --address 0x...
```

## Write

```bash
# Store a short message (content and format depend on Net Protocol API)
node scripts/notes.mjs write --address 0x... --message "Agent run 2025-02-08: deployment completed"
```

## Configuration

- **Network:** Base (chain id 8453).
- **Net Protocol:** Use official Net Protocol storage API or contract integration per their docs.

## Environment

| Variable | Required | Description |
|----------|----------|-------------|
| `BASE_RPC_URL` | No | Base RPC |
| Wallet / signer | Yes for write | Agent wallet with Base ETH for gas |

## Related Skills

- **base-tx-verify** — Verify write txs succeeded before relying on stored data.
