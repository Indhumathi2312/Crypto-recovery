"use client";

import React from "react";
import { motion } from "framer-motion";
import { ShieldAlert, ArrowRight, Home, RefreshCw, Lock, AlertTriangle, FileQuestion } from "lucide-react";
import Navbar from "@/components/common/Navbar";
import Footer from "@/components/common/Footer";
import Container from "@/components/common/Container";

export default function NotFound() {
  const terminalLogs = [
    { time: "00:00:01.02", status: "ERR", text: "Target block hash not resolved on mainnet node." },
    { time: "00:00:01.05", status: "WARN", text: "Requested URL path severed or unverified in ledger." },
    { time: "00:00:01.08", status: "INFO", text: "Initiating automatic failover to primary investigation desk..." },
  ];

  return (
    <div className="min-h-screen flex flex-col justify-between bg-[#F4F4F6] text-dark">
      <Navbar />

      <main className="flex-grow flex items-center justify-center py-24 sm:py-32 relative overflow-hidden">
        {/* Subtle Ambient Decorative Glows */}
        <div className="absolute top-1/4 left-10 w-96 h-96 bg-[#3E38F5]/10 rounded-full blur-[140px] pointer-events-none"></div>
        <div className="absolute bottom-10 right-10 w-80 h-80 bg-secondary/15 rounded-full blur-[120px] pointer-events-none"></div>
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#00000005_1px,transparent_1px),linear-gradient(to_bottom,#00000005_1px,transparent_1px)] bg-[size:3rem_3rem] pointer-events-none"></div>

        <Container>
          <div className="max-w-4xl mx-auto text-center relative z-10">
            
            {/* Top Monospace Alert Tag (Wunder Signature Theme) */}
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-red-500/10 border border-red-500/20 text-red-600 text-xs sm:text-sm font-mono font-bold uppercase tracking-widest mb-6 shadow-xs"
            >
              <span className="w-2 h-2 rounded-full bg-red-500 animate-ping flex-shrink-0"></span>
              <span>ERROR 404 // TRANSACTION HASH NOT FOUND</span>
            </motion.div>

            {/* Large 404 Typography */}
            <motion.h1
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-6xl sm:text-8xl md:text-9xl lg:text-[140px] font-serif font-bold text-[#10131A] tracking-tighter leading-none mb-4 select-none"
            >
              4<span className="text-[#3E38F5]">0</span>4
            </motion.h1>

            {/* Subtitle */}
            <motion.h2
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-2xl sm:text-3xl md:text-4xl font-serif font-bold text-[#10131A] mb-6"
            >
              Oops! This Blockchain Path Is Severed or Invalid.
            </motion.h2>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="text-text text-base sm:text-lg max-w-xl mx-auto leading-relaxed mb-10 font-sans"
            >
              The block, transaction hash, or recovery document you are attempting to locate has been archived, moved, or does not exist on our forensic ledger.
            </motion.p>

            {/* Wunder Signature Dark Forensic Terminal Card (rounded-[32px] bg-[#10131A]) */}
            <motion.div
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="bg-[#10131A] rounded-[32px] p-6 sm:p-8 text-white max-w-2xl mx-auto shadow-2xl border border-white/10 text-left mb-10 overflow-hidden relative"
            >
              <div className="flex items-center justify-between pb-4 border-b border-white/10 mb-4">
                <div className="flex items-center gap-2.5">
                  <FileQuestion className="w-5 h-5 text-secondary" />
                  <span className="text-sm font-serif font-bold text-white">Forensic Node Diagnostics v4.2</span>
                </div>
                <span className="text-xs font-mono text-amber-400 bg-amber-400/10 px-3 py-1 rounded-full border border-amber-400/30 font-bold">
                  ROUTE_SEVERED
                </span>
              </div>

              <div className="space-y-2.5 font-mono text-xs sm:text-sm">
                {terminalLogs.map((log, idx) => (
                  <div key={idx} className="flex items-start gap-3">
                    <span className="text-gray-500 flex-shrink-0">[{log.time}]</span>
                    <span className={`font-bold flex-shrink-0 ${log.status === "ERR" ? "text-red-400" : log.status === "WARN" ? "text-amber-400" : "text-secondary"}`}>
                      [{log.status}]:
                    </span>
                    <span className="text-gray-300">{log.text}</span>
                  </div>
                ))}
              </div>

              <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between text-xs text-gray-400 font-mono">
                <div className="flex items-center gap-2">
                  <Lock className="w-3.5 h-3.5 text-secondary" />
                  <span>256-Bit Encrypted Routing</span>
                </div>
                <span className="text-secondary font-bold">Recommended Action: Return Home</span>
              </div>
            </motion.div>

            {/* Quick Action Button Group */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="flex flex-col sm:flex-row items-center justify-center gap-4"
            >
              <a
                href="/"
                className="w-full sm:w-auto px-8 py-4 rounded-[16px] bg-[#3E38F5] hover:bg-[#2923D2] text-white font-bold text-base shadow-lg shadow-[#3E38F5]/25 transition duration-200 flex items-center justify-center gap-2.5 group cursor-pointer"
              >
                <Home className="w-5 h-5" />
                <span>Return To Homepage</span>
                <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
              </a>

              <a
                href="/#contact"
                className="w-full sm:w-auto px-8 py-4 rounded-[16px] bg-white hover:bg-gray-50 text-[#10131A] font-bold text-base border border-[#E2E2E6] shadow-sm transition duration-200 flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Request Case Review</span>
              </a>
            </motion.div>

          </div>
        </Container>
      </main>

      <Footer />
    </div>
  );
}
