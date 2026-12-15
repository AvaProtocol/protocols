---
"@avaprotocol/protocols": minor
---

Add a token catalog for Arbitrum One (42161): `Tokens` rows, the `@avaprotocol/protocols/tokens/arbitrum` subpath export, and a `dist/tokens/arbitrum.json` sidecar. 26 rows: WETH, USDC, USD₮0, USDC.e (bridged, legacy), DAI, USDS, USDe, PYUSD, USDG, FDUSD, FRAX, LUSD, GHO, cbBTC, WBTC, tBTC, wstETH, rETH, cbETH, weETH, ezETH, rsETH, ARB, LINK, UNI and AAVE. Each row has a source in provenance, with bridged rows naming their bridge, and every row passed `verify:tokens --allowances`. Two frozen Aave Core reserves on Arbitrum, EURS and MAI, are recorded as known gaps: no issuer page lists them. `verify:tokens` now checks chain 42161 (`RPC_URL_42161`).
