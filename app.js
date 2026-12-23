const escapeHtml = (v) => String(v ?? "").replace(/[&<>"'\`]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;", "\`": "&#96;" }[c]));
import { CHAINEXIT_CONFIG } from "./config.js";
import { buildLifiQuoteUrl, fetchLifiEscapeQuote, formatBaseUnits, getFeeReceiverForChain, toBaseUnits } from "./lifi.js";

const I18N = {
  en: {
    brandSub: "Emergency Migration & Escape Router",
    zeroCustody: "Zero-Custody · No Keys",
    heroKicker: "OPEN ON-CHAIN SAFETY NET · DECEMBER 2026",
    heroTitle: "Don't Let a Token Migration Deadline Freeze Your Funds.",
    heroLead: CHAINEXIT_CONFIG.taglineEn,
    m1Label: "Most Urgent Deadline",
    m2Label: "Transparent Router Fee",
    m3Label: "Custody Model",
    m3Val: "100% Unsigned Tx / Wallet Sign",
    migTitle: "Active Token Migrations (Primary-Verified Links)",
    migSub: "Always verify URLs against official announcements. Never enter a seed phrase anywhere.",
    routerTitle: "Non-Custodial Escape Swap & Cross-Chain Exit (LI.FI)",
    routerSub: "Quote an instant exit to USDC/ETH/SOL across EVM & Solana and generate an unsigned transaction payload. Transparent 0.30% (30 bps) distribution fee disclosed upfront.",
    fromChainLbl: "Source Chain",
    toChainLbl: "Destination Chain",
    fromTokenLbl: "Source Token (or paste verified contract)",
    toTokenLbl: "Destination Token",
    amountLbl: "Amount",
    walletLbl: "Your Wallet Address (Public Only — Never a Private Key)",
    feeDisclosureTitle: "Transparent Fee Disclosure:",
    feeDisclosureBody: "ChainExit attaches a 0.30% (0.003) LI.FI distributionFee paid atomically on-chain in the same transaction (plus standard LI.FI / bridge / gas costs). Zero custody, zero hidden markup.",
    btnQuote: "Get Live LI.FI Quote & Unsigned Tx",
    btnDemoQuote: "Preview Offline Simulation",
    pgKicker: "PUBLIC GOODS INFRASTRUCTURE · SAVE-TO-TIP",
    pgTitle: "Keep the Safety Net Open",
    pgDesc: "Zero-custody, MIT-licensed emergency safety infrastructure that prevents avoidable liquidations and stranded cross-chain funds. If this tool helped you avoid a missed deadline or phishing trap, you can voluntarily support open-source maintenance on any of 10 chains."
  },
  jp: {
    brandSub: "緊急トークン移行・脱出ルーター",
    zeroCustody: "完全非カストディアル・秘密鍵不要",
    heroKicker: "公共オンチェーン安全網 · 2026年12月",
    heroTitle: "トークン移行の締切放置で、資産を凍結させない。",
    heroLead: CHAINEXIT_CONFIG.taglineJp,
    m1Label: "最優先デッドライン",
    m2Label: "透明開示ルーター手数料",
    m3Label: "カストディ方式",
    m3Val: "100% 未署名Tx生成・本人ウォレット署名",
    migTitle: "進行中の公式トークン移行（一次確認済みリンク）",
    migSub: "必ず公式告知とURLを照合してください。シードフレーズ入力を求めるサイトは100%詐欺です。",
    routerTitle: "非カストディアル脱出スワップ＆クロスチェーン退避（LI.FI）",
    routerSub: "EVM・Solana間でUSDC/ETH/SOLへの即時脱出を見積もり、未署名Txを生成します。0.30%（30bps）のdistributionFeesを事前透明開示。",
    fromChainLbl: "移行元チェーン",
    toChainLbl: "退避先チェーン",
    fromTokenLbl: "移行元トークン（または公式コントラクト貼付）",
    toTokenLbl: "退避先トークン",
    amountLbl: "数量",
    walletLbl: "あなたの公開ウォレットアドレス（秘密鍵は絶対に入力しないこと）",
    feeDisclosureTitle: "手数料の完全透明開示：",
    feeDisclosureBody: "ChainExitはLI.FI公式 distributionFees（0.30% / 0.003）を同一Tx内で原子的に処理します（別途LI.FI標準料・ブリッジ・ガス代）。秘密鍵預かりゼロ、隠れ上乗せゼロ。",
    btnQuote: "LI.FIリアルタイム見積もり＆未署名Tx生成",
    btnDemoQuote: "オフライン見積もりプレビュー",
    pgKicker: "公共財インフラ · SAVE-TO-TIP",
    pgTitle: "Keep the Safety Net Open（公共安全網をオープンに保つ）",
    pgDesc: "非カストディアル・MITライセンスの緊急安全インフラです。期限切れ凍結やフィッシング回避に役立った場合、10チェーンいずれかから任意で開発維持を応援できます（返礼・保証なし）。"
  }
};

let currentLang = "en";

function formatCountdown(iso) {
  const diff = new Date(iso).getTime() - Date.now();
  if (diff <= 0) return currentLang === "jp" ? "締切超過" : "Deadline passed";
  const days = Math.floor(diff / 86400000);
  const hrs = Math.floor((diff % 86400000) / 3600000);
  return currentLang === "jp" ? `残り ${days}日 ${hrs}時間` : `${days}d ${hrs}h left`;
}

function applyI18n() {
  const dict = I18N[currentLang];
  document.documentElement.lang = currentLang === "jp" ? "ja" : "en";
  for (const el of document.querySelectorAll("[data-i18n]")) {
    const key = el.getAttribute("data-i18n");
    if (dict[key]) el.textContent = dict[key];
  }
  renderMigrations();
}

function renderMigrations() {
  const grid = document.getElementById("migrationGrid");
  grid.innerHTML = "";
  for (const m of CHAINEXIT_CONFIG.migrations) {
    const card = document.createElement("article");
    card.className = `mig-card ${m.urgency}`;
    const notes = currentLang === "jp" ? m.notesJp : m.notesEn;
    const deadlineLabel = currentLang === "jp" ? m.deadlineLabelJp : m.deadlineLabelEn;
    card.innerHTML = `
      <div class="mig-top">
        <span class="urgency ${m.urgency}">${m.urgency}</span>
        <span class="countdown">${formatCountdown(m.deadlineIso)}</span>
      </div>
      <h3 class="mig-pair">${m.pair}</h3>
      <div class="mig-meta">${m.issuer} · ${deadlineLabel}</div>
      <div class="mig-contracts">
        <div><strong>Old:</strong> ${m.oldContract}</div>
        <div><strong>New:</strong> ${m.newContract}</div>
      </div>
      <ul class="mig-notes">${notes.map(n => `<li>${n}</li>`).join("")}</ul>
      <div class="mig-links">
        <a class="btn-link btn-primary btn-small" href="${m.officialPortalUrl}" target="_blank" rel="noopener noreferrer">${currentLang === "jp" ? "公式移行ポータル" : "Official Portal"}</a>
        <a class="btn-link btn-secondary btn-small" href="${m.officialDocsUrl}" target="_blank" rel="noopener noreferrer">${currentLang === "jp" ? "公式告知" : "Official Notice"}</a>
        <button type="button" class="btn-ghost btn-small preset-btn" data-id="${m.id}">${currentLang === "jp" ? "脱出ルートへ読込" : "Load Escape Preset"}</button>
      </div>
    `;
    grid.appendChild(card);
  }
  for (const btn of grid.querySelectorAll(".preset-btn")) {
    btn.addEventListener("click", () => {
      const m = CHAINEXIT_CONFIG.migrations.find(x => x.id === btn.dataset.id);
      if (!m) return;
      document.getElementById("fromChain").value = String(m.defaultExitPreset.fromChain);
      populateTokens("fromChain", "fromTokenSelect");
      document.getElementById("fromTokenSelect").value = m.defaultExitPreset.fromToken;
      document.getElementById("toChain").value = String(m.defaultExitPreset.toChain);
      populateTokens("toChain", "toTokenSelect");
      document.getElementById("toTokenSelect").value = m.defaultExitPreset.toToken;
      document.getElementById("escape-router").scrollIntoView({ behavior: "smooth" });
    });
  }
}

function populateChains() {
  const fromEl = document.getElementById("fromChain");
  const toEl = document.getElementById("toChain");
  for (const c of CHAINEXIT_CONFIG.chains) {
    fromEl.add(new Option(`${c.name} (${c.id})`, String(c.id)));
    toEl.add(new Option(`${c.name} (${c.id})`, String(c.id)));
  }
  fromEl.value = "1";
  toEl.value = "42161";
  populateTokens("fromChain", "fromTokenSelect");
  populateTokens("toChain", "toTokenSelect");
  fromEl.addEventListener("change", () => populateTokens("fromChain", "fromTokenSelect"));
  toEl.addEventListener("change", () => populateTokens("toChain", "toTokenSelect"));
}

function populateTokens(chainSelectId, tokenSelectId) {
  const chainId = Number(document.getElementById(chainSelectId).value);
  const sel = document.getElementById(tokenSelectId);
  sel.innerHTML = "";
  const list = CHAINEXIT_CONFIG.tokensByChain[chainId] || [];
  for (const t of list) {
    sel.add(new Option(`${t.symbol} — ${t.name}`, t.address));
  }
}

function getSelectedTokenMeta(chainId, tokenAddr) {
  const list = CHAINEXIT_CONFIG.tokensByChain[Number(chainId)] || [];
  return list.find(t => t.address.toLowerCase() === tokenAddr.toLowerCase()) || { symbol: "TOKEN", decimals: 18 };
}

function renderQuoteResult(q, isSimulated = false) {
  const box = document.getElementById("quoteResult");
  box.classList.remove("hidden");
  const estOut = formatBaseUnits(q.toAmount, q.toDecimals || 6);
  const minOut = formatBaseUnits(q.toAmountMin, q.toDecimals || 6);
  const txPreview = q.unsignedTx ? JSON.stringify(q.unsignedTx, null, 2) : "No transactionRequest returned";
  box.innerHTML = `
    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;gap:8px;flex-wrap:wrap;">
      <strong>${isSimulated ? "Offline Preview (LI.FI Params Verified)" : "Live LI.FI Non-Custodial Quote"}</strong>
      <span class="pill-safe">Fee: 0.30% → ${q.receiver.slice(0, 10)}…${q.receiver.slice(-6)}</span>
    </div>
    <div class="quote-summary">
      <div class="quote-box"><span>Route Tool</span><strong>${escapeHtml(q.tool)}</strong></div>
      <div class="quote-box"><span>Estimated Output</span><strong>${estOut} ${escapeHtml(q.toSymbol)}</strong></div>
      <div class="quote-box"><span>Min Output (Slippage)</span><strong>${minOut} ${escapeHtml(q.toSymbol)}</strong></div>
      <div class="quote-box"><span>Est. Time</span><strong>${q.executionDurationSec != null ? q.executionDurationSec + "s" : "N/A"}</strong></div>
    </div>
    <div style="font-size:0.78rem;color:var(--muted);margin-bottom:8px;word-break:break-all;">
      <strong>LI.FI Request URL:</strong> ${escapeHtml(q.url)}
    </div>
    <pre class="tx-json" id="unsignedTxPre">${escapeHtml(txPreview)}</pre>
    <div class="router-actions" style="margin-top:10px;">
      <button type="button" id="btnCopyTx" class="btn-secondary btn-small">Copy Unsigned Tx JSON</button>
    </div>
  `;
  document.getElementById("btnCopyTx").addEventListener("click", async () => {
    await navigator.clipboard?.writeText(txPreview).catch(() => {});
    document.getElementById("btnCopyTx").textContent = "Copied!";
  });
}

function initDonations() {
  document.getElementById("donationDisclaimer").textContent = CHAINEXIT_CONFIG.donationDisclaimer;
  if (CHAINEXIT_CONFIG.QF_ROUND_URL) {
    document.getElementById("qfBanner").classList.remove("hidden");
    document.getElementById("qfLabel").textContent = CHAINEXIT_CONFIG.QF_ROUND_LABEL;
    document.getElementById("qfLink").href = CHAINEXIT_CONFIG.QF_ROUND_URL;
  }
  const grid = document.getElementById("walletGrid");
  for (const w of CHAINEXIT_CONFIG.donationWallets) {
    const item = document.createElement("div");
    item.className = "wallet-item";
    item.innerHTML = `
      <div class="wallet-meta">
        <span class="wallet-label">${w.label}</span>
        <span class="wallet-addr" title="${w.address}">${w.address}</span>
      </div>
      <button type="button" class="btn-ghost btn-small copy-wallet-btn" data-addr="${w.address}">Copy</button>
    `;
    grid.appendChild(item);
  }
  for (const btn of grid.querySelectorAll(".copy-wallet-btn")) {
    btn.addEventListener("click", async () => {
      await navigator.clipboard?.writeText(btn.dataset.addr).catch(() => {});
      const orig = btn.textContent;
      btn.textContent = "Copied";
      setTimeout(() => (btn.textContent = orig), 1500);
    });
  }
}

function gatherFormInput() {
  const fromChain = Number(document.getElementById("fromChain").value);
  const toChain = Number(document.getElementById("toChain").value);
  const customFrom = document.getElementById("fromTokenCustom").value.trim();
  const fromToken = customFrom || document.getElementById("fromTokenSelect").value;
  const toToken = document.getElementById("toTokenSelect").value;
  const meta = getSelectedTokenMeta(fromChain, fromToken);
  const fromAmount = toBaseUnits(document.getElementById("amountInput").value, meta.decimals);
  const fromAddress = document.getElementById("walletInput").value.trim();
  return { fromChain, toChain, fromToken, toToken, fromAmount, fromAddress };
}

document.addEventListener("DOMContentLoaded", () => {
  populateChains();
  renderMigrations();
  initDonations();
  applyI18n();

  document.getElementById("langToggle").addEventListener("click", () => {
    currentLang = currentLang === "en" ? "jp" : "en";
    applyI18n();
  });

  document.getElementById("quoteForm").addEventListener("submit", async (e) => {
    e.preventDefault();
    const box = document.getElementById("quoteResult");
    box.classList.remove("hidden");
    box.innerHTML = "<p>Fetching live LI.FI quote…</p>";
    try {
      const input = gatherFormInput();
      const quote = await fetchLifiEscapeQuote(input);
      renderQuoteResult(quote, false);
    } catch (err) {
      box.innerHTML = `<p style="color:var(--danger)"><strong>Quote error:</strong> ${escapeHtml(err.message)}</p>`;
    }
  });

  document.getElementById("btnDemoQuote").addEventListener("click", () => {
    try {
      const input = gatherFormInput();
      const url = buildLifiQuoteUrl(input);
      const receiver = getFeeReceiverForChain(input.fromChain);
      const toMeta = getSelectedTokenMeta(input.toChain, input.toToken);
      const estNum = BigInt(input.fromAmount);
      const simulatedOut = (estNum * 9945n / 10000n).toString();
      renderQuoteResult({
        url,
        receiver,
        feeRate: CHAINEXIT_CONFIG.feeRate,
        tool: "LI.FI Intents (Offline Simulation)",
        executionDurationSec: 18,
        fromAmount: input.fromAmount,
        toAmount: simulatedOut,
        toAmountMin: (estNum * 9895n / 10000n).toString(),
        toDecimals: toMeta.decimals,
        toSymbol: toMeta.symbol,
        unsignedTx: {
          note: "Unsigned preview only — sign only with your own wallet after live quote verification",
          chainId: input.fromChain,
          from: input.fromAddress,
          distributionFeeReceiver: receiver,
          distributionFeePercentage: String(CHAINEXIT_CONFIG.feeRate)
        }
      }, true);
    } catch (err) {
      const box = document.getElementById("quoteResult");
      box.classList.remove("hidden");
      box.innerHTML = `<p style="color:var(--danger)"><strong>Input error:</strong> ${escapeHtml(err.message)}</p>`;
    }
  });
});
