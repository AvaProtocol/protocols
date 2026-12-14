---
"@avaprotocol/protocols": minor
---

Add token catalogs for Unichain (130) and Robinhood Chain (4663): `Tokens` rows, `@avaprotocol/protocols/tokens/unichain` and `/tokens/robinhood` subpath exports, and `dist/tokens/unichain.json` / `robinhood.json` sidecars. Unichain lists WETH and Circle USDC; Robinhood Chain lists WETH and Paxos USDG. Each row has a canonical source in provenance and passed `verify:tokens --allowances`.
