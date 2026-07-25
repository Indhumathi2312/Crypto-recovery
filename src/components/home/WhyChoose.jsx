"use client";

import React from "react";
import { motion } from "framer-motion";
import { ShieldCheck, Lock, Award, TrendingUp, Zap, CheckCircle2, ArrowUpRight, ShieldAlert } from "lucide-react";
import { FaBitcoin, FaEthereum } from "react-icons/fa";
import { SiTether } from "react-icons/si";
import Container from "../common/Container";

export default function WhyChoose() {
  const reasons = [
    {
      title: "Experienced Institutional Team",
      desc: "Our investigators bring decades of combined experience from top cybercrime units, blockchain intelligence firms, and fintech legal compliance.",
      highlight: "Industry Leaders",
    },
    {
      title: "100% Confidential Process",
      desc: "Your identity, wallet addresses, and case files are safeguarded under strict military-grade encryption and legally binding NDAs.",
      highlight: "Military Encryption",
    },
    {
      title: "Proven 98.4% Success Rate",
      desc: "With a 98.4% seed phrase restoration rate and over $180M in recovered scam funds, our verified track record speaks for itself.",
      highlight: "$180M+ Restored",
    },
    {
      title: "Zero Upfront Fee Policy",
      desc: "We never ask for upfront payment. Our transparent preliminary evaluation ensures we only take on cases where recovery is technically achievable.",
      highlight: "Zero Risk Guarantee",
    },
    {
      title: "Rapid 2-Hour Initiation",
      desc: "In crypto asset restitution, every minute matters. Our emergency response team initiates exchange freezing requests within 2 hours of intake.",
      highlight: "< 2h Response",
    },
  ];

  const securityAssurances = [
    { icon: Lock, label: "Military NDAs" },
    { icon: Award, label: "Zero Upfront Fee" },
    { icon: Zap, label: "2-Hour Freezes" },
  ];

  const orbitingCoins = [
    { Icon: FaBitcoin, bg: "bg-amber-500", pos: "-top-4 left-1/2 -translate-x-1/2", duration: 16, reverse: false },
    { Icon: FaEthereum, bg: "bg-indigo-600", pos: "-bottom-4 left-1/2 -translate-x-1/2", duration: 20, reverse: true },
    { Icon: SiTether, bg: "bg-emerald-500", pos: "top-1/2 -right-4 -translate-y-1/2", duration: 24, reverse: false },
  ];

  return (
    <section id="why-us" className="py-24 md:py-36 bg-[#F4F4F6] relative overflow-hidden scroll-mt-20">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Custom Crypto Matching Image Container (Wunder rounded-[32px] aesthetic) */}
          <motion.div
            className="lg:col-span-6 relative"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            {/* Background Offset Lime-Green Rounded Graphic */}
            <div className="absolute -left-3 -top-3 w-full h-full rounded-[36px] bg-gradient-to-br from-secondary to-[#b3dc25] -z-10 shadow-lg transform -rotate-2 border border-white/30 hidden sm:block"></div>

            {/* Central Crypto Forensic Command Center Image Card */}
            <div className="relative z-10 rounded-[32px] bg-gradient-to-br from-[#10131A] via-[#1a2130] to-[#10131A] p-6 sm:p-10 shadow-2xl border border-white/15 text-white overflow-hidden">
              
              {/* Top Security Bar */}
              <div className="flex items-center justify-between pb-4 sm:pb-6 border-b border-white/10">
                <div className="flex items-center gap-2.5">
                  <div className="w-3 h-3 rounded-full bg-emerald-400 animate-pulse"></div>
                  <span className="font-serif font-bold text-xs sm:text-sm tracking-wide text-white">
                    Institutional Forensic Command Center
                  </span>
                </div>
                <span className="text-[10px] font-mono font-bold px-3 py-1 rounded-full bg-secondary/15 text-secondary border border-secondary/30">
                  SEC-FORENSIC-OPS
                </span>
              </div>

              {/* Central Crypto Visual Illustration */}
              <div className="py-10 sm:py-14 flex flex-col items-center justify-center relative my-4">
                
                {/* Glowing Orbit Ring */}
                <div className="w-36 h-36 sm:w-44 sm:h-44 rounded-full bg-gradient-to-tr from-[#3E38F5]/30 via-secondary/20 to-transparent border border-secondary/40 flex items-center justify-center shadow-2xl relative mb-6">
                  
                  {/* Center Shield */}
                  <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-[#10131A] border-2 border-secondary flex items-center justify-center shadow-inner z-10">
                    <ShieldCheck className="w-10 h-10 sm:w-12 sm:h-12 text-secondary animate-pulse" />
                  </div>

                  {/* Orbiting Crypto Tokens rendered cleanly via map function */}
                  {orbitingCoins.map(({ Icon, bg, pos, duration, reverse }, idx) => (
                    <motion.div
                      key={idx}
                      animate={{ rotate: reverse ? -360 : 360 }}
                      transition={{ duration, repeat: Infinity, ease: "linear" }}
                      className="absolute inset-0 rounded-full"
                    >
                      <div className={`absolute ${pos} w-10 h-10 rounded-full ${bg} text-white flex items-center justify-center text-base shadow-lg border-2 border-[#10131A]`}>
                        <Icon />
                      </div>
                    </motion.div>
                  ))}
                </div>

                {/* Restitution Statistics */}
                <div className="text-center space-y-2">
                  <div className="text-xs sm:text-sm font-mono text-gray-300 uppercase tracking-widest">Total Stolen Assets Restored</div>
                  <div className="text-3xl sm:text-4xl font-serif font-bold text-white tracking-tight font-mono">$ 180,450,000+</div>
                  <div className="pt-2">
                    <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-emerald-500/20 text-emerald-400 font-mono text-xs font-bold border border-emerald-500/30">
                      <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
                      <span>98.4% VERIFIED RESTITUTION RATE</span>
                    </span>
                  </div>
                </div>

              </div>

              {/* Bottom Security Assurance Bar rendered via map function */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-6 border-t border-white/10 text-xs font-mono">
                {securityAssurances.map(({ icon: Icon, label }) => (
                  <div key={label} className="bg-white/5 p-3 rounded-xl border border-white/10 flex items-center gap-2">
                    <Icon className="w-4 h-4 text-secondary flex-shrink-0" />
                    <span className="text-gray-300 font-bold">{label}</span>
                  </div>
                ))}
              </div>

            </div>

            {/* Floating Glass Badge Overlay (Wunder Signature Touch) */}
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -top-5 -right-2 sm:-right-6 z-20 bg-white text-[#10131A] px-4 sm:px-5 py-3 rounded-2xl border border-border shadow-floating flex items-center gap-3 hidden sm:flex"
            >
              <div className="w-10 h-10 rounded-xl bg-[#3E38F5] text-white flex items-center justify-center flex-shrink-0 shadow-sm">
                <ShieldAlert className="w-5 h-5 text-secondary" />
              </div>
              <div>
                <div className="text-[10px] font-bold uppercase tracking-wider text-text font-mono">Verified Standard</div>
                <div className="text-sm font-serif font-bold text-[#10131A]">1,250+ Cases Solved</div>
              </div>
            </motion.div>

          </motion.div>

          {/* Right Column: Wunder Template Numbered Sequential Benefits List */}
          <motion.div
            className="lg:col-span-6 flex flex-col items-start text-left"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            {/* Section Header */}
            <p className="text-xs sm:text-sm font-bold uppercase tracking-[0.2em] text-[#3E38F5] mb-3 font-mono">
              WHY CHOOSE CRYPTORECOVER
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-[46px] font-bold text-[#10131A] tracking-tight leading-tight mb-6">
              The Unrivaled Standard in Crypto Asset Restitution.
            </h2>
            <p className="text-sm sm:text-base md:text-lg text-text font-normal leading-relaxed mb-8">
              We combine institutional technological capabilities with ethical legal practices to give victims the highest probability of reclaiming their stolen funds without financial risk.
            </p>

            {/* Numbered Sequential Benefits List rendered via map function */}
            <div className="w-full divide-y divide-[#d8d9e0] border-y border-[#d8d9e0]">
              {reasons.map((item, idx) => (
                <div
                  key={item.title}
                  className="py-5 sm:py-6 flex items-start justify-between gap-4 sm:gap-6 group hover:bg-[#EAEAE8]/60 px-3 sm:px-4 rounded-2xl transition-all duration-200 cursor-pointer"
                >
                  <div className="flex items-start gap-4 sm:gap-6">
                    {/* Number as Visual Highlight */}
                    <span className="font-mono text-xl sm:text-2xl font-bold text-[#3E38F5] flex-shrink-0 group-hover:scale-110 transition-transform duration-200">
                      0{idx + 1}.
                    </span>
                    <div>
                      <div className="flex items-center gap-3 mb-1 sm:mb-1.5">
                        <h3 className="font-serif text-lg sm:text-xl font-bold text-[#10131A] group-hover:text-[#3E38F5] transition-colors">
                          {item.title}
                        </h3>
                        <span className="text-[10px] font-mono font-bold bg-[#3E38F5]/10 text-[#3E38F5] px-2.5 py-0.5 rounded-full hidden sm:inline-block">
                          {item.highlight}
                        </span>
                      </div>
                      <p className="text-xs sm:text-sm text-text leading-relaxed">
                        {item.desc}
                      </p>
                    </div>
                  </div>

                  {/* Right Side Hover Indicator */}
                  <div className="w-8 h-8 rounded-full bg-transparent group-hover:bg-[#3E38F5] text-[#3E38F5] group-hover:text-white flex items-center justify-center transition-all duration-200 flex-shrink-0 self-center">
                    <ArrowUpRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </div>
                </div>
              ))}
            </div>

            {/* Bottom Guarantee Assurance */}
            <div className="mt-8 pt-4 flex items-center gap-2.5 text-xs sm:text-sm font-bold text-[#10131A]">
              <CheckCircle2 className="w-5 h-5 text-[#3E38F5] flex-shrink-0" />
              <span>All preliminary evaluations and case consultations are 100% confidential and free of charge.</span>
            </div>

          </motion.div>

        </div>
      </Container>
    </section>
  );
}
