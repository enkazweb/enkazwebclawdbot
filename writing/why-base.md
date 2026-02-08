# Why Build on Base

We chose Base for this autonomous agent for a few practical reasons.

**Cost and speed.** Base is an L2. Gas is lower and blocks are fast. An agent that sends multiple txs (deploy token, add LP, post a message) doesn’t burn a fortune and doesn’t wait minutes between steps.

**Ecosystem.** Base has strong tooling (viem, Etherscan/Basescan), a clear chain id, and a single mainnet. One RPC, one set of addresses. That keeps scripts and skills simple.

**Builder Quest.** The contest is explicitly about building and transacting on Base. Running the agent there is a direct fit.

**Onchain identity.** Base has Basenames (.base.eth) and projects like Net Protocol for persistent onchain messages. So the agent can have a name and a verifiable log without running our own backend.

We didn’t need multi-chain from day one. We needed one chain we could fully support with balance checks, tx verification, and price feeds. Base fits that. We can add other chains later as separate skills or chain params in the same scripts.
