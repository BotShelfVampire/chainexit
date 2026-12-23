// ChainExit centralized configuration (non-custodial, MIT-licensed public infrastructure)
export const CHAINEXIT_CONFIG = {
  brand: "ChainExit",
  taglineEn: "Zero-custody, MIT-licensed emergency safety infrastructure that prevents avoidable liquidations and stranded cross-chain funds.",
  taglineJp: "非カストディアル・MITライセンスの緊急安全インフラ。防げたはずのトークン取り残しとクロスチェーン資産凍結をゼロへ。",
  lifiQuoteEndpoint: "https://li.quest/v1/quote",
  feeRate: 0.003, // 0.30% (30 bps) transparent distributionFees
  feeBps: 30,
  feeReceivers: {
    evm: "0xa22BbF67c85264e2606E133315858f9567DEfF8D",
    sol: "27f9r4obVczWnFMiUxq34jMN5eve5CuNTWYhY7EyCQsR"
  },
  // Optional Quadratic Funding round hook (set URL when a round is live)
  QF_ROUND_URL: "",
  QF_ROUND_LABEL: "Active Quadratic Funding Round — $1 support gets matched by ecosystem pools",
  donationDisclaimer:
    "Voluntary, non-refundable donation for MIT open-source maintenance. No equity, no token, no SLA, no warranty, and no obligation of future work.",
  donationWallets: [
    { symbol: "SUI", label: "SUI", address: "0x711ec17bc04d82d6b9da72922647c71772973de42a84c9c89ebf6f08fa582557" },
    { symbol: "EVM", label: "ETH / EVM", address: "0xa22BbF67c85264e2606E133315858f9567DEfF8D" },
    { symbol: "SOL", label: "SOL", address: "27f9r4obVczWnFMiUxq34jMN5eve5CuNTWYhY7EyCQsR" },
    { symbol: "TON", label: "TON", address: "UQBimKw2uQPOZYXFYHNL6pcT3NwtUiBKrsQCPayIhPoArNlV" },
    { symbol: "BTC", label: "BTC", address: "bc1qundf3kjswctgmhz9k2tdggmu4xgx60hsjrxap4" },
    { symbol: "USDT_TRC20", label: "USDT (TRC-20)", address: "TQTtLjSknfuu9Esd2bzYTgXMkNJH8FKWdg" },
    { symbol: "APT", label: "APT", address: "0x8153e3b24171a17a8dce96b11e11d95328cc4ec193595b3865f31cc91b93422c" },
    { symbol: "ATOM", label: "ATOM", address: "cosmos156ga4ygep3tsle8kd3rezk7r8r0uzpma3tpt3u" },
    { symbol: "NEAR", label: "NEAR", address: "099388ec47e5c114dc1d8203e7edf5de59db2d2aa3a3ad6514bac06574e33b7e" },
    { symbol: "LTC", label: "LTC", address: "ltc1q36gg8k4t2arwpz307p4pkqhkdnudgfw6hlkfru" }
  ],
  chains: [
    { id: 1, key: "eth", name: "Ethereum", type: "EVM" },
    { id: 42161, key: "arb", name: "Arbitrum", type: "EVM" },
    { id: 8453, key: "bas", name: "Base", type: "EVM" },
    { id: 10, key: "opt", name: "OP Mainnet", type: "EVM" },
    { id: 137, key: "pol", name: "Polygon", type: "EVM" },
    { id: 56, key: "bsc", name: "BNB Chain", type: "EVM" },
    { id: 1151111081099710, key: "sol", name: "Solana", type: "SVM" }
  ],
  tokensByChain: {
    1: [
      { symbol: "CPOOL", name: "Clearpool (Legacy ERC-20)", address: "0x66761Fa41377003622aEE3c7675Fc7b5c1C2FaC5", decimals: 18 },
      { symbol: "USDC", name: "USD Coin", address: "0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48", decimals: 6 },
      { symbol: "USDT", name: "Tether USD", address: "0xdAC17F958D2ee523a2206206994597C13D831ec7", decimals: 6 },
      { symbol: "WETH", name: "Wrapped Ether", address: "0xC02aaA39b223FE8D0A0e5C4F27eAD9083C756Cc2", decimals: 18 }
    ],
    42161: [
      { symbol: "USDC", name: "USD Coin", address: "0xaf88d065e77c8cC2239327C5EDb3A432268e5831", decimals: 6 },
      { symbol: "USDT", name: "Tether USD", address: "0xFd086bC7CD5C481DCC9C85ebE478A1C0b69FCbb9", decimals: 6 },
      { symbol: "WETH", name: "Wrapped Ether", address: "0x82aF49447D8a07e3bd95BD0d56f35241523fBab1", decimals: 18 }
    ],
    8453: [
      { symbol: "USDC", name: "USD Coin", address: "0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913", decimals: 6 },
      { symbol: "WETH", name: "Wrapped Ether", address: "0x4200000000000000000000000000000000000006", decimals: 18 }
    ],
    10: [
      { symbol: "USDC", name: "USD Coin", address: "0x0b2C639c533813f4Aa9D7837CAf62653d097Ff85", decimals: 6 },
      { symbol: "USDT", name: "Tether USD", address: "0x94b008aA00579c1307B0EF2c499aD98a8ce58e58", decimals: 6 }
    ],
    137: [
      { symbol: "USDC", name: "USD Coin", address: "0x3c499c542cEF5E3811e1192ce70d8cC03d5c3359", decimals: 6 },
      { symbol: "USDT", name: "Tether USD", address: "0xc2132D05D31c914a87C6611C10748AEb04B58e8F", decimals: 6 }
    ],
    56: [
      { symbol: "USDC", name: "USD Coin", address: "0x8AC76a51cc950d9822D68b83fE1Ad97B32Cd580d", decimals: 18 },
      { symbol: "USDT", name: "Tether USD", address: "0x55d398326f99059fF775485246999027B3197955", decimals: 18 }
    ],
    1151111081099710: [
      { symbol: "SOL", name: "Solana", address: "11111111111111111111111111111111", decimals: 9 },
      { symbol: "USDC", name: "USD Coin", address: "EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v", decimals: 6 }
    ]
  },
  migrations: [
    {
      id: "icx-soda",
      urgency: "CRITICAL",
      pair: "ICX → SODA",
      issuer: "ICON Foundation / SODAX",
      deadlineIso: "2026-12-31T23:59:59Z",
      deadlineLabelEn: "Dec 31, 2026 (ICON Network Shutdown)",
      deadlineLabelJp: "2026年12月31日 締切（ICONネットワーク終了と同時）",
      officialPortalUrl: "https://support.sodax.com",
      officialDocsUrl: "https://www.icon.foundation/blog/2026/icx-to-soda-migration-update-open-a-support-ticket-by-december-31",
      oldContract: "Native ICON Network (check official notice; do not trust unofficial wrapped contracts)",
      newContract: "SODA (verified via official SODAX / ICON Foundation notice)",
      notesEn: [
        "All pending SODAX Migrate requests are queued; holders MUST open a support ticket at support.sodax.com (or official community Discord) by Dec 31, 2026 to verify and complete migration.",
        "Never paste your seed phrase or private key into any third-party site claiming instant ICX-to-SODA swaps.",
        "If holding EVM/Solana liquidity or bridged assets you want to move to USDC/ETH before year-end, use the non-custodial escape router below."
      ],
      notesJp: [
        "SODAX Migrateで申請済みの保留案件は、2026年12月31日までに公式サポート（support.sodax.com または公式Discord）でチケット起票が必須。",
        "シードフレーズや秘密鍵の入力を求める非公式「即時変換サイト」は100%詐欺。必ず公式リンクから照合すること。",
        "年末前にEVM/Solana上の関連流動性をUSDC等へ退避したい場合は、下の非カストディアル脱出ルーターで未署名Txを見積もり可能。"
      ],
      defaultExitPreset: { fromChain: 1, toChain: 42161, fromToken: "0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48", toToken: "0xaf88d065e77c8cC2239327C5EDb3A432268e5831" }
    },
    {
      id: "cpool-clear",
      urgency: "HIGH",
      pair: "CPOOL → CLEAR",
      issuer: "Clearpool",
      deadlineIso: "2027-02-17T23:59:59Z",
      deadlineLabelEn: "Feb 17, 2027 (1:1 ERC-20 Swap Window)",
      deadlineLabelJp: "2027年2月17日 締切（1:1 ERC-20移行期間）",
      officialPortalUrl: "https://clearpool.finance/swap",
      officialDocsUrl: "https://docs.clearpool.finance/clearpool/token/cpool/cpool-clear-migration",
      oldContract: "0x66761fa41377003622aee3c7675fc7b5c1c2fac5",
      newContract: "0x5200f539478F58D9aEA962095ba3b16b5e550E00",
      notesEn: [
        "Official 1:1 CPOOL → CLEAR swap is live at clearpool.finance/swap from Nov 17, 2026 (04:00 UTC) to Feb 17, 2027 (Ethereum gas only, 0% swap fee).",
        "Staked CPOOL must be unstaked from legacy oracles first; non-Ethereum CPOOL must be bridged via clearpool.finance/bridge.",
        "Prefer exiting legacy CPOOL directly into USDC on Ethereum or Arbitrum instead of migrating? Quote an instant non-custodial escape swap below."
      ],
      notesJp: [
        "公式1:1移行は2026年11月17日〜2027年2月17日まで clearpool.finance/swap で実施中（移行手数料無料、ETHガスのみ）。",
        "ステーキング中のCPOOLは旧オラクルからアンステークが必要。他チェーン保有分は clearpool.finance/bridge でEthereumへ移動後に移行。",
        "移行せずそのままCPOOLをUSDC等へ脱出換金したい場合は、下のLI.FI非カストディアルルーターで即見積もり可能。"
      ],
      defaultExitPreset: { fromChain: 1, toChain: 1, fromToken: "0x66761Fa41377003622aEE3c7675Fc7b5c1C2FaC5", toToken: "0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48" }
    },
    {
      id: "thor-metro",
      urgency: "ACTIVE",
      pair: "THOR / vTHOR / uTHOR / yTHOR → METRO",
      issuer: "THORSwap × Metro Exchange",
      deadlineIso: "2027-12-21T12:00:00Z",
      deadlineLabelEn: "Dec 21, 2026 – Dec 21, 2027 (12:00 UTC)",
      deadlineLabelJp: "2026年12月21日〜2027年12月21日 12:00 UTC",
      officialPortalUrl: "https://metro.exchange/migrate",
      officialDocsUrl: "https://docs.thorswap.finance/thorswap/thor/usdthor-to-usdmetro-migration",
      oldContract: "Verify exact THOR/vTHOR/uTHOR/yTHOR Ethereum contracts in official THORSwap docs",
      newContract: "Locked METRO position on Ethereum (non-transferable upon migration)",
      notesEn: [
        "TIP-19 migration went live Dec 21, 2026 on Ethereum mainnet via metro.exchange/migrate.",
        "Migrating converts THOR/vTHOR/uTHOR/yTHOR into a non-transferable Locked METRO position tied to your wallet (check early-unlock rules before signing).",
        "You can inspect eligibility on metro.exchange/migrate without connecting a wallet. To exit liquid ERC-20 holdings to USDC/WETH instead of locking, paste the verified token address below."
      ],
      notesJp: [
        "TIP-19に基づく移行が2026年12月21日にEthereumメインネットで開始（公式ポータル：metro.exchange/migrate）。",
        "移行後はウォレット紐付けの譲渡不可「Locked METRO」となるため、早期アンロック条件を必ず公式ドキュメントで確認すること。",
        "ウォレット未接続で対象確認が可能。ロックせず流動性の高いUSDC/ETHへ退避したい場合は、公式コントラクトを確認の上で下の脱出ルーターを利用可能。"
      ],
      defaultExitPreset: { fromChain: 1, toChain: 42161, fromToken: "0xC02aaA39b223FE8D0A0e5C4F27eAD9083C756Cc2", toToken: "0xaf88d065e77c8cC2239327C5EDb3A432268e5831" }
    }
  ]
};

// Fee recipients are pinned: frozen at load, never read from URL, cookies or storage.
Object.freeze(CHAINEXIT_CONFIG.feeReceivers);
Object.freeze(CHAINEXIT_CONFIG);
