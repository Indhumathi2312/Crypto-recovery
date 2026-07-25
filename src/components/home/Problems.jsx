"use client";

import React from "react";
import { motion } from "framer-motion";
import { AlertTriangle, Lock, ShieldAlert, Key, Ban, Cpu, ArrowRight, Wallet } from "lucide-react";
import { FaBitcoin, FaEthereum } from "react-icons/fa";
import { SiTether } from "react-icons/si";
import Container from "../common/Container";
import CTAButton from "../common/CTAButton";

export default function Problems() {
  // Problems array mapped to minimize code weight
  const problems = [
    { title: "Wallet Hacked", desc: "Unauthorized drain of MetaMask, Ledger, Trust Wallet, or Phantom.", icon: AlertTriangle },
    { title: "Investment Scam", desc: "Victim of Ponzi schemes, fake cloud mining, or WhatsApp syndicates.", icon: ShieldAlert },
    { title: "Exchange Frozen", desc: "Account suspended or withdrawals blocked on major CEXs without cause.", icon: Ban },
    { title: "Lost Private Keys", desc: "Forgotten seed phrases, corrupted keystores, or damaged hardware wallets.", icon: Key },
    { title: "Fake Platform", desc: "Fraudulent broker websites manipulating charts and refusing payouts.", icon: Lock },
    { title: "DeFi Exploit", desc: "Malicious smart contract approvals, flash loan attacks, or rug pulls.", icon: Cpu },
  ];

  // Config for floating crypto token animations
  const floatingCoins = [
    { Icon: FaBitcoin, bg: "from-amber-500 to-amber-600 shadow-amber-500/30", pos: "top-10 left-6 sm:left-10 transform -rotate-12", anim: { y: [0, -15, 0], rotate: [0, 10, 0] }, delay: 0 },
    { Icon: FaEthereum, bg: "from-indigo-500 to-purple-600 shadow-indigo-500/30", pos: "top-16 right-6 sm:right-10 transform rotate-12", anim: { y: [0, 15, 0], rotate: [0, -10, 0] }, delay: 0.8 },
    { Icon: SiTether, bg: "from-emerald-500 to-teal-600 shadow-emerald-500/30", pos: "bottom-12 left-10 sm:left-14", anim: { x: [0, 12, 0], y: [0, -8, 0] }, delay: 1.5 },
  ];

  return (
    <section className="py-24 md:py-36 bg-[#F4F4F6] relative overflow-hidden text-dark">
      {/* Subtle Background Glows */}
      <div className="absolute top-1/3 left-10 w-96 h-96 bg-[#3E38F5]/5 rounded-full blur-[140px] pointer-events-none"></div>
      <div className="absolute bottom-10 right-10 w-80 h-80 bg-secondary/10 rounded-full blur-[120px] pointer-events-none"></div>

      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left: Large Interactive Wallet Illustration & Floating Coins (Wunder Dark Card style) */}
          <motion.div
            className="lg:col-span-6 relative flex justify-center items-center"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <div className="relative w-full max-w-md lg:max-w-none aspect-[1/1] rounded-[36px] bg-gradient-to-br from-[#10131A] to-[#202738] p-8 shadow-2xl border border-white/10 flex flex-col justify-center items-center text-center overflow-hidden">
              
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(62,56,245,0.2),transparent_70%)] pointer-events-none"></div>

              {/* Central Shielded Wallet Illustration */}
              <div className="relative z-10 w-44 h-44 rounded-[32px] bg-gradient-to-br from-red-500/20 to-[#3E38F5]/30 border border-white/20 flex flex-col items-center justify-center shadow-2xl mb-6">
                <Wallet className="w-20 h-20 text-white mb-2" />
                <span className="text-xs font-mono font-bold text-red-400 bg-red-500/10 px-3 py-1 rounded-full border border-red-500/30">
                  COMPROMISED
                </span>
              </div>

              <h3 className="font-serif text-2xl sm:text-3xl text-white font-bold mb-2">
                Digital Asset Loss Detected
              </h3>
              <p className="text-sm text-gray-300 max-w-xs mb-6 font-sans">
                Our forensic tracing algorithms isolate unauthorized transactions across all major blockchains.
              </p>

              {/* Floating Crypto Coins rendered cleanly via map function */}
              {floatingCoins.map(({ Icon, bg, pos, anim, delay }, idx) => (
                <motion.div
                  key={idx}
                  animate={anim}
                  transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut", delay }}
                  className={`absolute ${pos} z-20 w-14 h-14 sm:w-16 sm:h-16 lg:w-20 lg:h-20 rounded-2xl bg-gradient-to-br ${bg} shadow-xl flex items-center justify-center border border-white/30 text-white text-2xl sm:text-3xl lg:text-4xl`}
                >
                  <Icon />
                </motion.div>
              ))}

              {/* Security Tag */}
              <div className="absolute bottom-6 right-8 bg-white/10 backdrop-blur-md px-4 py-2 rounded-xl border border-white/15 flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-secondary animate-ping"></div>
                <span className="text-xs font-mono font-bold text-white">Forensic Team Standby</span>
              </div>

            </div>
          </motion.div>

          {/* Right: Wunder Template Content & Problems Grid */}
          <motion.div
            className="lg:col-span-6 flex flex-col items-start text-left"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            {/* Monospace Royal Blue Tag */}
            <p className="text-xs sm:text-sm font-bold uppercase tracking-[0.2em] text-[#3E38F5] mb-3 font-mono flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#3E38F5] animate-ping flex-shrink-0"></span>
              <span>COMMON CRYPTO CRISES</span>
            </p>

            <h2 className="font-serif text-3xl sm:text-4xl lg:text-[48px] font-bold text-[#10131A] tracking-tight leading-tight mb-6">
              Have You Experienced Any Of These <span className="text-[#3E38F5]">Critical Scenarios?</span>
            </h2>

            <p className="text-text text-base sm:text-lg leading-relaxed mb-8">
              Time is the most critical factor when recovering digital assets. Whether your funds were drained via a malicious smart contract or a sophisticated social engineering scheme, immediate action is required before assets are laundered through mixers.
            </p>

            {/* 6 Problems Grid rendered via map function */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full mb-8">
              {problems.map((prob, idx) => {
                const IconComp = prob.icon;
                return (
                  <div
                    key={idx}
                    className="p-5 rounded-[24px] bg-[#EBEBEF] border border-[#E2E2E6] shadow-xs flex items-start gap-3.5 hover:border-[#3E38F5]/40 transition-all duration-300"
                  >
                    <div className="w-10 h-10 rounded-xl bg-red-500/10 text-red-600 flex items-center justify-center flex-shrink-0 mt-0.5 shadow-xs">
                      <IconComp className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-serif font-bold text-[#10131A] text-base mb-1">{prob.title}</h4>
                      <p className="text-xs text-text leading-relaxed font-sans">{prob.desc}</p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Wunder Signature Lime Green Banner (#D8FF4D) */}
            <div className="w-full p-6 rounded-[24px] bg-[#D8FF4D] text-[#10131A] flex flex-col sm:flex-row items-center justify-between gap-6 shadow-lg border border-[#3E38F5]/10">
              <div className="flex items-center gap-4 text-left">
                <div className="w-12 h-12 rounded-2xl bg-[#3E38F5] text-white flex items-center justify-center flex-shrink-0 font-bold text-xl shadow-md">
                  !
                </div>
                <div>
                  <h4 className="font-serif font-bold text-[#10131A] text-base">Don&apos;t Wait For Mixers To Hide Your Funds</h4>
                  <p className="text-xs font-mono text-[#10131A]/80 mt-0.5">Freezes must be requested within 24-48 hours for maximum recovery chance.</p>
                </div>
              </div>
              
              <CTAButton href="#contact" variant="primary" size="md" className="w-full sm:w-auto whitespace-nowrap font-bold shadow-md">
                <span>Start Free Trace</span>
              </CTAButton>
            </div>

          </motion.div>

        </div>
      </Container>
    </section>
  );
}
