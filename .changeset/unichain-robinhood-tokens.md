---
"@avaprotocol/protocols": minor
---

Add token catalogs for Unichain (130) and Robinhood Chain (4663): `Tokens` rows, `@avaprotocol/protocols/tokens/unichain` and `/tokens/robinhood` subpath exports, and `dist/tokens/unichain.json` / `robinhood.json` sidecars. Unichain lists WETH, USDC, USD₮0, USDS, RLUSD, wstETH, weETH and UNI; Robinhood Chain lists WETH, USDG and UNI. Each row has a canonical source in provenance and passed `verify:tokens --allowances`.
