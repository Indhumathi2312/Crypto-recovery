import { Wallet, ShieldAlert, Scale, Activity, Layers, FileSearch } from "lucide-react";

export const servicesData = [
  {
    id: "wallet-recovery",
    title: "Wallet Recovery",
    description: "Specialized recovery solutions for hacked hardware and software wallets, lost passphrase access, and compromised private keys.",
    icon: Wallet,
    features: [
      "Lost Private Key Restoration",
      "Compromised Seed Phrase Analysis",
      "Hardware Wallet Access Help",
      "Multi-Sig Wallet Dispute Resolution"
    ],
    highlight: "98% Success in Seed Recovery"
  },
  {
    id: "scam-recovery",
    title: "Investment Scam Recovery",
    description: "Aggressive tracing and recovery assistance for victims of fraudulent trading platforms, Ponzi schemes, and pig butchering scams.",
    icon: ShieldAlert,
    features: [
      "Fake Broker Investigation",
      "Romance & Pig Butchering Scams",
      "Unregulated Exchange Tracing",
      "Asset Freezing Coordination"
    ],
    highlight: "$120M+ Recovered from Scams"
  },
  {
    id: "exchange-dispute",
    title: "Exchange Dispute",
    description: "Professional legal and compliance mediation for frozen accounts, wrongful termination of access, and unauthorized withdrawals on CEXs.",
    icon: Scale,
    features: [
      "Frozen Account Unlocking",
      "KYC & AML Dispute Representation",
      "Unauthorized Withdrawal Recovery",
      "Tier-1 Exchange Liaison (Binance, Coinbase, etc.)"
    ],
    highlight: "Rapid 48h Response"
  },
  {
    id: "blockchain-analysis",
    title: "Blockchain Analysis",
    description: "Forensic tracing of stolen cryptocurrency across Bitcoin, Ethereum, USDT, Solana, and multi-chain DeFi mixers or bridges.",
    icon: Activity,
    features: [
      "Advanced Forensics & Graph Tracing",
      "Mixer & Tumbler De-anonymization",
      "Cross-Chain Bridge Tracking",
      "Court-Admissible Expert Reports"
    ],
    highlight: "120+ Blockchains Monitored"
  },
  {
    id: "defi-recovery",
    title: "DeFi Recovery",
    description: "Navigating complex smart contract exploits, flash loan attacks, malicious liquidity pools, and rug pulls in decentralized finance.",
    icon: Layers,
    features: [
      "Smart Contract Exploit Tracing",
      "Rug Pull & Honeypot Investigation",
      "Stolen Liquidity Pool Tracking",
      "Whitehat Protocol Coordination"
    ],
    highlight: "Specialized DeFi Forensics"
  },
  {
    id: "fraud-investigation",
    title: "Fraud Investigation",
    description: "Comprehensive cyber investigation combining on-chain analytics with OSINT (Open Source Intelligence) to identify perpetrators.",
    icon: FileSearch,
    features: [
      "Perpetrator Identity Resolution",
      "Global Law Enforcement Liaison",
      "Subpoena & Legal Support Documentation",
      "Asset Seizure Coordination"
    ],
    highlight: "Global Jurisdictional Reach"
  }
];
