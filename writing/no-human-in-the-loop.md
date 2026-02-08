# No Human in the Loop

Builder Quest asks for agents that are “no-human-in-the-loop” and “demonstrably building and/or transacting on Base.” Here’s how we interpret that for this repo.

**Autonomous means the agent decides and acts.** Within its rules and skills, it chooses when to check balance, when to verify a tx, when to post. No human approving each tweet or each transaction. The human sets the agent up (wallet, keys, skills, env) and optionally sets guardrails (e.g. max spend, which skills are on). After that, the agent runs.

**Transacting on Base** means the agent’s wallet actually sends txs on Base mainnet (or testnet if the contest allows): deploys, transfers, LP, or onchain messages. So the design must include real signing and real txs, not only reading the chain.

**Demonstrably** means you can show it: links to the agent’s X or Farcaster profile, and ideally to onchain activity (Basescan, Net Protocol storage, etc.). So we built skills that lead to verifiable actions: tx verify before announce, balance guard before send, and optional onchain notes.

We didn’t add a “human approval” step in the middle of a flow. The agent has the keys (or access to a signer) and the skills; it operates within that box. If you want a softer version, you can add a “dry run” or “propose only” mode in your own fork and still use these skills for the onchain parts.
