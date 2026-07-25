"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, CheckCircle2, Activity, Scale, Layers, FileText } from "lucide-react";
import { FaBitcoin, FaEthereum } from "react-icons/fa";
import { SiTether } from "react-icons/si";
import Container from "../common/Container";
import { servicesData } from "@/data/services";

// Config table mapping each service ID to its high-tech Crypto Visual UI properties (reduces code weight significantly)
const visualConfigs = {
  "wallet-recovery": {
    icons: [FaBitcoin, FaEthereum],
    iconBgs: ["bg-amber-500", "bg-indigo-500"],
    label: "Target Address",
    value: "0x3b9...41c2",
    badge: "SEED RESTORED",
    badgeColor: "bg-secondary/20 text-secondary border-secondary/30",
  },
  "scam-recovery": {
    icons: [SiTether],
    iconBgs: ["bg-emerald-500"],
    label: "Fraud Traced",
    value: "USDT • USDT-ERC20",
    badge: "ASSETS FROZEN",
    badgeColor: "bg-emerald-500/20 text-emerald-400 border-emerald-500/30",
    pulse: "bg-emerald-400",
  },
  "exchange-dispute": {
    icons: [Scale],
    iconBgs: ["bg-blue-600"],
    label: "CEX Liaison",
    value: "Binance • Coinbase",
    badge: "48H RESPONSE",
    badgeColor: "bg-blue-500/20 text-blue-300 border-blue-500/30",
  },
  "blockchain-analysis": {
    icons: [Activity],
    iconBgs: ["bg-purple-600"],
    label: "Tx Graph Hash",
    value: "0x9a8f...b271",
    badge: "98.4% TRACED",
    badgeColor: "bg-secondary/20 text-secondary border-secondary/30",
  },
  "defi-recovery": {
    icons: [Layers],
    iconBgs: ["bg-indigo-500"],
    label: "Smart Contract",
    value: "Liquidity Pool Audit",
    badge: "POOL SECURED",
    badgeColor: "bg-purple-500/20 text-purple-300 border-purple-500/30",
  },
  "fraud-investigation": {
    icons: [FileText],
    iconBgs: ["bg-amber-600"],
    label: "Legal Jurisdiction",
    value: "Cyber Law Affidavit",
    badge: "COURT READY",
    badgeColor: "bg-amber-500/20 text-amber-300 border-amber-500/30",
  },
};

// Lightweight component that renders customized Crypto Visual UI Boxes using map functions and config objects
function CryptoVisualBox({ id }) {
  const cfg = visualConfigs[id] || visualConfigs["fraud-investigation"];
  return (
    <div className="bg-[#10131A] rounded-2xl p-4 my-5 border border-white/10 shadow-inner flex items-center justify-between text-white">
      <div className="flex items-center gap-3">
        {/* Map over config icons to render stacked or single token graphics */}
        <div className="flex -space-x-2">
          {cfg.icons.map((Icon, idx) => (
            <div
              key={idx}
              className={`w-8 h-8 rounded-full ${cfg.iconBgs[idx]} text-white flex items-center justify-center text-sm shadow-md border border-[#10131A]`}
            >
              <Icon className="w-4 h-4" />
            </div>
          ))}
        </div>
        <div>
          <div className="text-[10px] font-mono text-gray-400">{cfg.label}</div>
          <div className="text-xs font-mono font-bold text-gray-200">{cfg.value}</div>
        </div>
      </div>
      <span className={`text-[9px] sm:text-[10px] font-mono px-2.5 py-1 rounded-full font-bold border flex items-center gap-1 ${cfg.badgeColor}`}>
        {cfg.pulse && <span className={`w-1.5 h-1.5 rounded-full ${cfg.pulse} animate-pulse`}></span>}
        <span>{cfg.badge}</span>
      </span>
    </div>
  );
}

export default function Services() {
  return (
    <section id="services" className="py-24 md:py-36 bg-[#F4F4F6] relative overflow-hidden scroll-mt-20">
      <Container>
        {/* Section Header (Wunder SEO Template Aesthetic) */}
        <div className="mb-12 sm:mb-16 text-left">
          <p className="text-xs sm:text-sm font-bold uppercase tracking-[0.2em] text-[#3E38F5] mb-3 font-mono">
            OUR SPECIALIZED SERVICES
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-[48px] font-bold text-[#10131A] tracking-tight leading-tight max-w-2xl">
            Specialized Crypto Recovery and Blockchain Tracing Solutions.
          </h2>
        </div>

        {/* Services Cards Grid using map function to keep code clean and lightweight */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 sm:gap-10">
          {servicesData.map((service, idx) => {
            const IconComponent = service.icon;
            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="p-8 sm:p-10 rounded-[32px] bg-[#EAEAE8] border-0 transition-all duration-300 flex flex-col justify-between group relative overflow-hidden"
              >
                <div>
                  {/* Top Header: Wunder Royal Blue Circular Icon & Highlight Tag */}
                  <div className="flex items-center justify-between mb-2">
                    <div className="w-14 h-14 rounded-2xl bg-[#3E38F5] text-white flex items-center justify-center shadow-sm flex-shrink-0 group-hover:scale-105 transition-transform duration-300">
                      <IconComponent className="w-7 h-7 text-[#D8FF4D]" />
                    </div>
                    <span className="text-xs font-mono font-bold text-[#10131A] bg-white/90 backdrop-blur-sm px-3.5 py-1.5 rounded-full shadow-sm border border-white/60">
                      {service.highlight}
                    </span>
                  </div>

                  {/* High-Tech Crypto Visual UI Box rendered concisely from config map */}
                  <CryptoVisualBox id={service.id} />

                  {/* Title & Description */}
                  <h3 className="font-serif text-2xl font-bold text-[#10131A] mb-3 group-hover:text-[#3E38F5] transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-sm text-text leading-relaxed mb-6">
                    {service.description}
                  </p>

                  {/* Features List using map function */}
                  <div className="space-y-2.5 mb-8 pt-4 border-t border-[#d8d9e0]">
                    {service.features.map((feat, i) => (
                      <div key={i} className="flex items-center gap-2.5 text-xs sm:text-sm text-[#10131A] font-medium">
                        <CheckCircle2 className="w-4 h-4 text-[#3E38F5] flex-shrink-0" />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Bottom Action Link */}
                <a
                  href="#contact"
                  className="inline-flex items-center justify-between w-full pt-4 border-t border-[#d8d9e0] text-sm font-bold text-[#10131A] group-hover:text-[#3E38F5] transition-colors mt-auto"
                >
                  <span>Request Forensic Trace</span>
                  <div className="w-9 h-9 rounded-full bg-white group-hover:bg-[#3E38F5] group-hover:text-white flex items-center justify-center transition-all duration-300 shadow-sm">
                    <ArrowUpRight className="w-4 h-4" />
                  </div>
                </a>
              </motion.div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
