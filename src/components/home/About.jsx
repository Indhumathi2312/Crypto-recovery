"use client";

import React from "react";
import { motion } from "framer-motion";
import { Shield, Search, Users, Globe, FileCheck, ArrowRight, Lock } from "lucide-react";
import Container from "../common/Container";
import CTAButton from "../common/CTAButton";

export default function About() {
  // Config array for features rendered via map function to reduce code weight
  const features = [
    { num: "01", title: "Blockchain Investigation", desc: "Proprietary graph algorithms mapping transaction hops across mixers and cross-chain bridges.", icon: Search },
    { num: "02", title: "Professional Team", desc: "Former cybercrime investigators, certified forensic analysts, and compliance legal advisors.", icon: Users },
    { num: "03", title: "Worldwide Support", desc: "Active jurisdictional liaisons in the US, UK, EU, Switzerland, Singapore, and Hong Kong.", icon: Globe },
    { num: "04", title: "Transparent Process", desc: "Real-time client dashboard tracking every step of the investigation without hidden upfront fees.", icon: FileCheck },
  ];

  return (
    <section id="why-us" className="py-24 md:py-36 bg-white text-dark relative overflow-hidden scroll-mt-20">
      {/* Subtle Background Glows */}
      <div className="absolute top-1/3 left-10 w-96 h-96 bg-[#3E38F5]/5 rounded-full blur-[140px] pointer-events-none"></div>
      <div className="absolute bottom-10 right-10 w-80 h-80 bg-secondary/10 rounded-full blur-[120px] pointer-events-none"></div>

      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Interactive Forensic Investigation Visual (Wunder Rounded-[32px] Dark Card) */}
          <motion.div
            className="lg:col-span-6 relative flex justify-center"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            {/* Background Offset Accent Block */}
            <div className="absolute -right-3 -top-3 w-full h-full rounded-[36px] bg-gradient-to-br from-[#3E38F5]/20 to-secondary/30 -z-10 shadow-lg transform rotate-1 border border-white/40 hidden sm:block"></div>

            <div className="relative w-full aspect-[4/3] sm:aspect-[16/11] rounded-[32px] bg-gradient-to-br from-[#10131A] via-[#1a2130] to-[#10131A] p-6 sm:p-8 shadow-2xl border border-white/15 flex flex-col justify-between overflow-hidden text-white">
              
              {/* Top Header */}
              <div className="flex items-center justify-between pb-4 border-b border-white/10">
                <div className="flex items-center gap-2">
                  <Shield className="w-5 h-5 text-secondary" />
                  <span className="text-sm font-serif font-bold text-white">Forensic Graph Engine v4.2</span>
                </div>
                <span className="text-xs font-mono text-emerald-400 bg-emerald-500/10 px-3 py-1 rounded-full border border-emerald-500/30 font-bold">
                  SYSTEM ACTIVE
                </span>
              </div>

              {/* Center Simulated Chain Tracing Node Graph */}
              <div className="my-auto py-6 flex flex-col items-center justify-center relative">
                <div className="flex items-center justify-center gap-4 sm:gap-8 w-full">
                  
                  {/* Source Node */}
                  <div className="flex flex-col items-center">
                    <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-red-500/20 border border-red-500/40 flex items-center justify-center text-red-400 font-bold font-mono text-xs shadow-lg">
                      Victim
                    </div>
                    <span className="text-[10px] font-mono text-gray-400 mt-1">0x3b...89c1</span>
                  </div>

                  {/* Arrow 1 */}
                  <div className="flex-1 h-0.5 bg-gradient-to-r from-red-500/50 via-[#3E38F5] to-secondary relative">
                    <motion.div
                      animate={{ x: [0, 40, 0] }}
                      transition={{ duration: 2.5, repeat: Infinity, ease: "linear" }}
                      className="absolute -top-1 left-0 w-2.5 h-2.5 rounded-full bg-secondary shadow-md shadow-secondary"
                    ></motion.div>
                  </div>

                  {/* Mixer Node */}
                  <div className="flex flex-col items-center">
                    <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-[#3E38F5]/20 border border-[#3E38F5]/40 flex items-center justify-center text-[#3E38F5] font-bold font-mono text-xs shadow-lg">
                      Mixer
                    </div>
                    <span className="text-[10px] font-mono text-gray-400 mt-1">Tornado/Bridge</span>
                  </div>

                  {/* Arrow 2 */}
                  <div className="flex-1 h-0.5 bg-gradient-to-r from-[#3E38F5] via-secondary to-emerald-500 relative">
                    <motion.div
                      animate={{ x: [0, 40, 0] }}
                      transition={{ duration: 2.5, repeat: Infinity, ease: "linear", delay: 1 }}
                      className="absolute -top-1 left-0 w-2.5 h-2.5 rounded-full bg-emerald-400 shadow-md shadow-emerald-400"
                    ></motion.div>
                  </div>

                  {/* Destination Exchange Node */}
                  <div className="flex flex-col items-center">
                    <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center text-emerald-400 font-bold font-mono text-xs shadow-lg">
                      Tier-1 CEX
                    </div>
                    <span className="text-[10px] font-mono text-gray-400 mt-1">Account Frozen</span>
                  </div>

                </div>
              </div>

              {/* Bottom Verification Status */}
              <div className="bg-white/5 backdrop-blur-md rounded-2xl p-4 border border-white/10 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-secondary/20 flex items-center justify-center text-secondary flex-shrink-0">
                    <Lock className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-white">Admissible Expert Witness Documentation</div>
                    <div className="text-[11px] font-mono text-gray-400">Court-verified chain of custody report</div>
                  </div>
                </div>
                <div className="hidden sm:block text-xs font-mono font-bold text-secondary bg-secondary/10 px-3 py-1.5 rounded-xl border border-secondary/20">
                  100% Verified
                </div>
              </div>

            </div>
          </motion.div>

          {/* Right Column: Wunder Template Content & Numbered List Aesthetic */}
          <motion.div
            className="lg:col-span-6 flex flex-col items-start text-left"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            {/* Monospace Royal Blue Tag */}
            <p className="text-xs sm:text-sm font-bold uppercase tracking-[0.2em] text-[#3E38F5] mb-3 font-mono">
              ABOUT OUR FORENSIC EDGE
            </p>
            
            {/* Bold Serif Headline */}
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-[#10131A] leading-tight mb-6">
              Helping Victims Recover Their <span className="text-[#3E38F5]">Digital Assets Safely.</span>
            </h2>

            {/* Description */}
            <p className="text-base sm:text-lg text-text leading-relaxed mb-8">
              When cryptocurrency is stolen, traditional law enforcement often lacks the specialized blockchain tools and jurisdictional reach required to intervene. We bridge that gap by providing rapid forensic tracing, direct liaison with exchange compliance teams, and legal support without advance financial burdens.
            </p>

            {/* Numbered Features List (Wunder Signature Style using map function to reduce code weight) */}
            <div className="w-full space-y-4 mb-10">
              {features.map((feat, idx) => (
                <div key={idx} className="pb-4 border-b border-[#E2E2E6] flex items-start gap-4">
                  <span className="text-sm font-mono font-bold text-[#3E38F5] bg-[#3E38F5]/10 px-2.5 py-1 rounded-lg flex-shrink-0 mt-0.5">
                    {feat.num}.
                  </span>
                  <div>
                    <h4 className="text-base sm:text-lg font-serif font-bold text-[#10131A] mb-1">
                      {feat.title}
                    </h4>
                    <p className="text-xs sm:text-sm text-text leading-relaxed">{feat.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Action Button */}
            <CTAButton href="#process" variant="primary" size="lg" className="font-bold shadow-lg shadow-[#3E38F5]/25">
              <span>Explore Recovery Process</span>
            </CTAButton>
          </motion.div>

        </div>
      </Container>
    </section>
  );
}
