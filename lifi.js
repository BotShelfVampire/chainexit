import { CHAINEXIT_CONFIG } from "./config.js";

export const SOLANA_CHAIN_ID = 1151111081099710;

export function getFeeReceiverForChain(fromChainId) {
  return Number(fromChainId) === SOLANA_CHAIN_ID
    ? CHAINEXIT_CONFIG.feeReceivers.sol
    : CHAINEXIT_CONFIG.feeReceivers.evm;
}

export function toBaseUnits(amountStr, decimals) {
  const clean = String(amountStr || "").trim();
  if (!/^\d+(\.\d+)?$/.test(clean)) {
    throw new Error("Amount must be a positive decimal number");
  }
  const [whole, frac = ""] = clean.split(".");
  const padded = (frac + "0".repeat(decimals)).slice(0, decimals);
  const raw = (whole + padded).replace(/^0+/, "") || "0";
  if (raw === "0") throw new Error("Amount must be greater than zero");
  return raw;
}

export function formatBaseUnits(rawStr, decimals, maxFrac = 4) {
  const s = String(rawStr || "0").replace(/^0+/, "") || "0";
  if (decimals === 0) return s;
  const padded = s.padStart(decimals + 1, "0");
  const whole = padded.slice(0, -decimals);
  const frac = padded.slice(-decimals).slice(0, maxFrac).replace(/0+$/, "");
  return frac ? `${whole}.${frac}` : whole;
}

/**
 * Build LI.FI /v1/quote URL using official permissionless distributionFees (no API key, no integrator needed).
 */
export function buildLifiQuoteUrl({
  fromChain,
  toChain,
  fromToken,
  toToken,
  fromAmount,
  fromAddress,
  toAddress,
  order = "RECOMMENDED",
  slippage = 0.005
}) {
  if (!fromChain || !toChain || !fromToken || !toToken || !fromAmount || !fromAddress) {
    throw new Error("Missing required LI.FI quote parameters");
  }
  const receiver = getFeeReceiverForChain(fromChain);
  const params = new URLSearchParams();
  params.set("fromChain", String(fromChain));
  params.set("toChain", String(toChain));
  params.set("fromToken", String(fromToken));
  params.set("toToken", String(toToken));
  params.set("fromAmount", String(fromAmount));
  params.set("fromAddress", String(fromAddress));
  if (toAddress) params.set("toAddress", String(toAddress));
  params.set("order", String(order));
  params.set("slippage", String(slippage));
  // Official LI.FI permissionless distributionFees (atomic same-Tx payout via FeeForwarder)
  params.set("distributionFees[0][receiver]", receiver);
  params.set("distributionFees[0][percentage]", String(CHAINEXIT_CONFIG.feeRate));
  return `${CHAINEXIT_CONFIG.lifiQuoteEndpoint}?${params.toString()}`;
}

export async function fetchLifiEscapeQuote(input, fetchImpl = globalThis.fetch) {
  const url = buildLifiQuoteUrl(input);
  const res = await fetchImpl(url, { headers: { Accept: "application/json" } });
  const text = await res.text();
  let data;
  try {
    data = JSON.parse(text);
  } catch {
    throw new Error(`Invalid JSON from LI.FI (HTTP ${res.status})`);
  }
  if (!res.ok) {
    throw new Error(data?.message || `LI.FI quote failed with HTTP ${res.status}`);
  }
  return {
    url,
    receiver: getFeeReceiverForChain(input.fromChain),
    feeRate: CHAINEXIT_CONFIG.feeRate,
    tool: data.tool || data.estimate?.tool || "LI.FI",
    executionDurationSec: data.estimate?.executionDuration ?? null,
    fromAmount: data.estimate?.fromAmount || input.fromAmount,
    toAmount: data.estimate?.toAmount || "0",
    toAmountMin: data.estimate?.toAmountMin || "0",
    toDecimals: data.action?.toToken?.decimals ?? 6,
    toSymbol: data.action?.toToken?.symbol || "",
    feeCosts: data.estimate?.feeCosts || [],
    gasCosts: data.estimate?.gasCosts || [],
    unsignedTx: data.transactionRequest || null,
    raw: data
  };
}
