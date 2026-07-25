"use client";

import React from "react";
import { motion } from "framer-motion";
import { ShieldCheck, ArrowRight, TrendingUp, CheckCircle, Lock, Shield, BarChart3, PieChart } from "lucide-react";
import { FaBitcoin, FaEthereum } from "react-icons/fa";
import { SiTether } from "react-icons/si";
import Container from "../common/Container";

export default function Hero() {
  // Config data for mapping repetitive UI elements to reduce code weight
  const trustAssurances = [
    { icon: CheckCircle, text: "Zero Upfront Fee Policy" },
    { icon: Lock, text: "100% Confidential NDAs" },
    { icon: Shield, text: "98.4% Tracing Accuracy" },
  ];

  const chartLegend = [
    { color: "bg-primary", label: "BTC (45%)" },
    { color: "bg-secondary", label: "ETH (35%)" },
    { color: "bg-emerald-500", label: "USDT (20%)" },
  ];

  const weeklyBars = [40, 65, 45, 80, 55, 90, 75];
  const weekDays = ["M", "T", "W", "T", "F", "S", "S"];

  return (
    <section className="relative pt-32 sm:pt-40 pb-24 md:pt-48 md:pb-36 overflow-hidden bg-gradient-to-br from-primary via-[#2D27D4] to-[#1F19BE] text-white rounded-b-[40px] sm:rounded-b-[60px] lg:rounded-b-[80px] shadow-2xl">
      {/* Subtle Background Waves & Glows */}
      <div className="absolute top-0 right-1/4 w-[400px] sm:w-[600px] h-[400px] sm:h-[600px] bg-secondary/10 rounded-full blur-[140px] pointer-events-none -z-10 animate-pulse"></div>
      <div className="absolute bottom-0 left-10 w-[300px] sm:w-[500px] h-[300px] sm:h-[500px] bg-white/10 rounded-full blur-[120px] pointer-events-none -z-10"></div>
      
      {/* Grid Pattern Overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff10_1px,transparent_1px),linear-gradient(to_bottom,#ffffff10_1px,transparent_1px)] bg-[size:3rem_3rem] sm:bg-[size:4rem_4rem] opacity-20 pointer-events-none -z-10"></div>

      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Wunder SEO Content Aesthetic */}
          <motion.div
            className="lg:col-span-6 flex flex-col items-start text-left z-10"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            {/* Top Raw Uppercase Yellow/Lime Badge (Wunder Style) */}
            <p className="text-xs sm:text-sm font-bold uppercase tracking-widest text-secondary mb-3 sm:mb-4 font-mono flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-secondary animate-ping flex-shrink-0"></span>
              <span>FORENSIC CRYPTO ASSET RESTITUTION</span>
            </p>

            {/* Solid White Headline (Serif Font, Wunder Style) */}
            <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-[54px] xl:text-[60px] font-bold text-white leading-[1.15] mb-5 sm:mb-6 tracking-tight">
              Reclaim Stolen Cryptocurrency With Certified Blockchain Forensics.
            </h1>

            {/* Description */}
            <p className="text-sm sm:text-base md:text-lg text-gray-200 font-normal leading-relaxed mb-8 max-w-xl">
              Our proprietary forensic algorithms trace cross-chain transactions, isolate compromised wallets, and coordinate with tier-1 exchange security teams to freeze and recover your stolen assets without upfront financial risk.
            </p>

            {/* Two Side-by-Side CTA Buttons (Wunder Style) */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 sm:gap-4 w-full sm:w-auto mb-10 sm:mb-12">
              <a
                href="/#contact"
                className="px-6 sm:px-8 py-4 sm:py-4 rounded-xl bg-secondary hover:bg-secondary-hover text-[#10131A] font-bold text-sm sm:text-base shadow-floating transition-all duration-300 flex items-center justify-center gap-2 group cursor-pointer text-center min-h-[48px]"
              >
                <span>Get Free Consultation</span>
                <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 transition-transform duration-300 group-hover:translate-x-1" />
              </a>

              <a
                href="/#process"
                className="px-6 sm:px-8 py-4 sm:py-4 rounded-xl border-2 border-white/40 hover:border-white bg-transparent hover:bg-white/10 text-white font-bold text-sm sm:text-base transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer text-center min-h-[48px]"
              >
                <span>Our Recovery Process</span>
              </a>
            </div>

            {/* Trust Assurances rendered concisely via map function */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4 pt-6 border-t border-white/15 w-full text-xs sm:text-sm text-gray-300">
              {trustAssurances.map(({ icon: Icon, text }) => (
                <div key={text} className="flex items-center gap-2 font-medium">
                  <Icon className="w-4 h-4 text-secondary flex-shrink-0" />
                  <span>{text}</span>
                </div>
              ))}
            </div>

          </motion.div>

          {/* Right Column: Wunder Template Dashboard & Offset Lime Graphic */}
          <motion.div
            className="lg:col-span-6 relative flex flex-col items-center justify-center py-4 sm:py-6"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="relative w-full max-w-sm sm:max-w-md lg:max-w-lg flex flex-col items-center justify-center">
              
              {/* Background Offset Lime-Green Rounded Rectangle (Signature Wunder Graphic) */}
              <div className="absolute -right-1 sm:-right-2 top-4 sm:top-8 w-60 sm:w-72 lg:w-80 h-[320px] sm:h-[380px] lg:h-[420px] rounded-[32px] sm:rounded-[40px] bg-gradient-to-br from-secondary to-[#b3dc25] shadow-2xl transform rotate-6 border border-white/20 -z-10"></div>
              
              {/* Secondary Dark Offset Card Behind */}
              <div className="absolute -left-1 sm:-left-2 bottom-4 sm:bottom-8 w-56 sm:w-64 lg:w-72 h-[280px] sm:h-[340px] rounded-[28px] sm:rounded-[36px] bg-[#10131A]/80 backdrop-blur-md shadow-2xl transform -rotate-6 border border-white/10 -z-10"></div>

              {/* Central Glass Cyber-Forensic Dashboard Card */}
              <div className="relative z-10 w-full rounded-[28px] sm:rounded-[32px] bg-gradient-to-br from-[#10131A] via-[#1a2130] to-[#10131A] p-5 sm:p-8 shadow-floating border border-white/20 flex flex-col justify-between mb-6 lg:mb-0">
                
                {/* Dashboard Header */}
                <div className="flex items-center justify-between pb-3 sm:pb-4 border-b border-white/10">
                  <div className="flex items-center gap-2 sm:gap-2.5">
                    <div className="w-2.5 sm:w-3 h-2.5 sm:h-3 rounded-full bg-red-500 animate-pulse"></div>
                    <span className="font-serif font-bold text-xs sm:text-sm text-white">Live Chain Trace Engine</span>
                  </div>
                  <span className="text-[9px] sm:text-[10px] font-mono font-bold px-2 sm:px-2.5 py-0.5 sm:py-1 rounded-full bg-secondary/15 text-secondary border border-secondary/30">
                    ID: #CR-8942
                  </span>
                </div>

                {/* Central Tracing Visual */}
                <div className="py-6 sm:py-8 flex flex-col items-center justify-center relative">
                  <div className="w-20 h-20 sm:w-28 sm:h-28 rounded-full bg-gradient-to-br from-primary/30 to-secondary/20 border border-secondary/40 flex items-center justify-center shadow-lg relative mb-4">
                    <ShieldCheck className="w-10 h-10 sm:w-12 sm:h-12 text-secondary animate-pulse" />
                    
                    {/* Orbiting Crypto Coins */}
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
                      className="absolute inset-0 rounded-full"
                    >
                      <div className="absolute -top-2 sm:-top-3 left-1/2 -translate-x-1/2 w-6 sm:w-8 h-6 sm:h-8 rounded-full bg-amber-500 text-white flex items-center justify-center text-xs sm:text-sm shadow-md border border-white/30">
                        <FaBitcoin />
                      </div>
                    </motion.div>
                    
                    <motion.div
                      animate={{ rotate: -360 }}
                      transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
                      className="absolute inset-0 rounded-full"
                    >
                      <div className="absolute -bottom-2 sm:-bottom-3 left-1/2 -translate-x-1/2 w-6 sm:w-8 h-6 sm:h-8 rounded-full bg-indigo-500 text-white flex items-center justify-center text-xs sm:text-sm shadow-md border border-white/30">
                        <FaEthereum />
                      </div>
                    </motion.div>
                  </div>

                  <div className="text-center">
                    <div className="text-[11px] sm:text-xs font-mono text-gray-400">Target Ecosystems</div>
                    <div className="text-sm sm:text-base font-bold text-white">BTC • ETH • USDT • Solana</div>
                  </div>
                </div>

                {/* Dashboard Footer Status */}
                <div className="bg-white/5 rounded-xl sm:rounded-2xl p-3 sm:p-3.5 border border-white/10 flex items-center justify-between text-[11px] sm:text-xs font-mono">
                  <span className="text-gray-300">Forensic Status:</span>
                  <span className="text-emerald-400 font-bold flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping"></span>
                    <span>ACTIVE TRACING</span>
                  </span>
                </div>

              </div>

              {/* RESPONSIVE FLOATING CARDS (Wunder Style):
                  On mobile/tablet (< lg), they flow in a structured grid below the central card without overlapping or clipping!
                  On desktop (lg:), they become absolute floating elements orbiting the central card! */}
              <div className="w-full grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 lg:block">
                
                {/* FLOATING CARD 1: Weekly Tracing Chart */}
                <motion.div
                  animate={{ y: [0, -8, 0] }}
                  transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
                  className="bg-[#10131A] p-4 rounded-2xl border border-white/20 shadow-floating w-full lg:w-52 xl:w-56 lg:absolute lg:-top-6 lg:-left-6 xl:-left-8 z-20"
                >
                  <div className="flex items-center justify-between mb-2 sm:mb-3">
                    <span className="text-xs font-bold text-white flex items-center gap-1.5">
                      <BarChart3 className="w-4 h-4 text-secondary flex-shrink-0" />
                      <span>Weekly Tracing</span>
                    </span>
                    <span className="text-[10px] font-mono text-secondary bg-secondary/15 px-2 py-0.5 rounded-full font-bold">
                      98.4%
                    </span>
                  </div>
                  
                  {/* Mini Bar Chart rendered via map */}
                  <div className="flex items-end justify-between h-12 sm:h-14 gap-1.5 pt-1 sm:pt-2">
                    {weeklyBars.map((height, i) => (
                      <div key={i} className="flex-1 flex flex-col items-center gap-1">
                        <div
                          style={{ height: `${height}%` }}
                          className={`w-full rounded-t-sm transition-all ${
                            i === 5 ? "bg-secondary shadow-sm shadow-secondary/50" : "bg-primary/40"
                          }`}
                        ></div>
                        <span className="text-[8px] text-gray-400 font-mono">
                          {weekDays[i]}
                        </span>
                      </div>
                    ))}
                  </div>
                </motion.div>

                {/* FLOATING CARD 2: Recovered Assets Donut Chart */}
                <motion.div
                  animate={{ y: [0, 8, 0] }}
                  transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 0.7 }}
                  className="bg-white text-dark p-4 rounded-2xl border border-border shadow-floating w-full lg:w-48 xl:w-52 lg:absolute lg:top-1/4 lg:-right-6 xl:-right-8 z-20"
                >
                  <div className="flex items-center gap-2 mb-2">
                    <PieChart className="w-4 h-4 text-primary flex-shrink-0" />
                    <span className="text-xs font-bold text-dark">Recovered Assets</span>
                  </div>
                  
                  {/* Mini Donut Graphic */}
                  <div className="flex items-center justify-between gap-2 sm:gap-3 my-1 sm:my-2">
                    <div className="w-11 sm:w-12 h-11 sm:h-12 rounded-full border-4 border-primary border-r-secondary border-b-emerald-500 flex items-center justify-center text-[10px] font-bold font-mono text-dark flex-shrink-0">
                      $180M
                    </div>
                    
                    {/* Legend rendered via map */}
                    <div className="space-y-1 text-[10px] font-medium text-text">
                      {chartLegend.map(({ color, label }) => (
                        <div key={label} className="flex items-center gap-1.5">
                          <span className={`w-2 h-2 rounded-full ${color} flex-shrink-0`}></span>
                          <span>{label}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </motion.div>

                {/* FLOATING CARD 3: Total Recovered Badge */}
                <motion.div
                  animate={{ y: [0, -6, 0], x: [0, 3, 0] }}
                  transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 1.2 }}
                  className="bg-white text-dark px-4 sm:px-5 py-3.5 sm:py-4 rounded-2xl border border-border shadow-floating flex items-center gap-3 sm:col-span-2 lg:col-span-1 lg:w-auto lg:absolute lg:-bottom-6 lg:-left-2 xl:left-4 z-20"
                >
                  <div className="w-10 sm:w-12 h-10 sm:h-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center flex-shrink-0">
                    <ShieldCheck className="w-5 sm:w-6 h-5 sm:h-6" />
                  </div>
                  <div>
                    <div className="text-[10px] sm:text-[11px] font-bold uppercase tracking-wider text-text">Total Recovered</div>
                    <div className="text-base sm:text-lg font-serif font-bold text-dark font-mono">$ 180,450,000</div>
                    <div className="text-[9px] sm:text-[10px] font-bold text-emerald-600 flex items-center gap-1 mt-0.5">
                      <TrendingUp className="w-3 h-3" />
                      <span>+24% this month</span>
                    </div>
                  </div>
                </motion.div>

              </div>

            </div>
          </motion.div>

        </div>
      </Container>
    </section>
  );
}
