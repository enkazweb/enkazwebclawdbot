---
name: base-tx-verify
description: Verify that a Base transaction actually succeeded (receipt status, revert reason) before announcing or posting. Use after sending a tx and before tweeting or posting success.
---

# Base Tx Verify

Before the agent announces a successful swap, deploy, or transfer, use this skill to confirm the transaction succeeded on Base. Prevents claiming success when the tx reverted or failed.

## When to Use

- After sending any Base transaction (transfer, swap, deploy, LP add/remove).
- Before posting to X or Farcaster that something succeeded.
- In cron or pipelines that depend on tx success.

## Quick Check

```bash
node scripts/tx-verify.mjs --tx 0x<tx_hash>
# or
node scripts/tx-verify.mjs --tx <tx_hash>
```

## Output

- **Success:** exit 0, receipt status 1, optional events summary.
- **Failure:** exit 1, revert reason if available, so the agent can report accurately.

## Integration

Use in a pipeline:

1. Send tx → get `txHash`.
2. Run `tx-verify.mjs --tx <txHash>`.
3. If success → post/announce; if failure → log and do not announce success.

## Environment

| Variable | Required | Description |
|----------|----------|-------------|
| `BASE_RPC_URL` | No | Base RPC URL |

## Dependencies

- `viem` — getTransactionReceipt, decode revert data
