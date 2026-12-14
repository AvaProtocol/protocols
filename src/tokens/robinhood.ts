// Per-chain token catalog — Robinhood Chain mainnet.
//
// Available via the subpath export:
//   import { tokens, chainId } from "@avaprotocol/protocols/tokens/robinhood";
//   const usdc = tokens.USDC?.address;
//
// Consumers that only need one chain's tokens get this single file in
// their bundle instead of every chain's worth of data via the root
// `Tokens` namespace.

import data from "./data/robinhood.json" with { type: "json" };
import { Chains } from "../chains";
import { buildChainTokenMap, type TokenDataRow } from "./per-chain";
import type { TokenChainEntry } from "./types";

export const chainId = Chains.RobinhoodMainnet;

export const tokens: Readonly<Record<string, TokenChainEntry>> = buildChainTokenMap(
  data as ReadonlyArray<TokenDataRow>,
  "src/tokens/data/robinhood.json",
);

export default tokens;
