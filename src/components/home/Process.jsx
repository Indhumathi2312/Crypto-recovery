"use client";

import React from "react";
import { motion } from "framer-motion";
import { CheckCircle2, ArrowRight } from "lucide-react";
import Container from "../common/Container";
import CTAButton from "../common/CTAButton";
import { processData } from "@/data/process";

export default function Process() {
  return (
    <section id="process" className="py-24 md:py-36 bg-[#0B0B0C] text-white relative overflow-hidden scroll-mt-20">
      {/* Subtle Ambient Glows */}
      <div className="absolute top-1/3 right-10 w-96 h-96 bg-[#3E38F5]/10 rounded-full blur-[140px] pointer-events-none"></div>
      <div className="absolute bottom-10 left-10 w-80 h-80 bg-secondary/10 rounded-full blur-[120px] pointer-events-none"></div>

      <Container>
        {/* Section Header (Wunder SEO Template Dark Aesthetic) */}
        <div className="mb-12 sm:mb-16 text-left">
          <p className="text-xs sm:text-sm font-bold uppercase tracking-[0.2em] text-[#D8FF4D] mb-3 font-mono flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#D8FF4D] animate-ping flex-shrink-0"></span>
            <span>OUR RECOVERY WORKFLOW</span>
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-[48px] font-bold text-white tracking-tight leading-tight max-w-2xl">
            A Clear, Transparent Path To Reclaiming Your Stolen Assets.
          </h2>
        </div>

        {/* Horizontal Workflow Grid (Wunder Transparent Borderless Aesthetic using map function) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 sm:gap-12 relative z-10 mb-16 sm:mb-20">
          {processData.map((stepItem, idx) => (
            <motion.div
              key={stepItem.step}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.15 }}
              className="flex flex-col justify-between group relative"
            >
              <div>
                {/* Step Number Badge: Royal Blue Circle with Bright Lime Number (Wunder Signature) */}
                <div className="flex items-center justify-between mb-6">
                  <div className="w-16 h-16 rounded-2xl bg-[#3E38F5] text-[#D8FF4D] font-mono font-bold text-2xl flex items-center justify-center shadow-lg group-hover:scale-105 transition-transform duration-300 border border-white/10">
                    {stepItem.step}
                  </div>
                  <span className="text-xs font-mono font-bold text-gray-400 bg-white/5 px-3 py-1 rounded-full border border-white/10">
                    STAGE 0{idx + 1}
                  </span>
                </div>

                {/* Step Heading & Description */}
                <h3 className="font-serif text-2xl font-bold text-white mb-3 group-hover:text-[#D8FF4D] transition-colors">
                  {stepItem.title}
                </h3>
                <p className="text-sm sm:text-base text-gray-300 leading-relaxed mb-6">
                  {stepItem.description}
                </p>

                {/* Bullet Points rendered cleanly via map function */}
                <div className="space-y-2.5 mb-8 pt-4 border-t border-white/10">
                  {stepItem.details.map((detail, i) => (
                    <div key={i} className="flex items-center gap-2.5 text-xs sm:text-sm text-gray-200 font-medium">
                      <CheckCircle2 className="w-4 h-4 text-[#D8FF4D] flex-shrink-0" />
                      <span>{detail}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Bottom Step Action Link */}
              <a
                href="#contact"
                className="inline-flex items-center gap-2 text-sm font-bold text-[#D8FF4D] group-hover:translate-x-1.5 transition-transform duration-200 mt-auto pt-4 border-t border-white/10 w-full"
              >
                <span>Initiate Stage {stepItem.step}</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </motion.div>
          ))}
        </div>

        {/* Bottom Consultation CTA Card (Wunder Rounded-[32px] Dark Card Aesthetic) */}
        <div className="bg-gradient-to-br from-[#1a2130] via-[#10131A] to-[#1a2130] rounded-[32px] p-8 sm:p-12 text-white shadow-2xl border border-white/15 flex flex-col sm:flex-row items-center justify-between gap-6 max-w-4xl mx-auto">
          <div className="text-left">
            <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#D8FF4D] mb-1 block">
              100% Confidential Consultation
            </span>
            <h3 className="font-serif text-2xl sm:text-3xl font-bold text-white mb-2">
              Ready to Initiate Your Case Review?
            </h3>
            <p className="text-sm text-gray-300 max-w-md leading-relaxed">
              Speak with a senior forensic blockchain analyst today without any upfront financial obligation.
            </p>
          </div>
          <CTAButton href="#contact" variant="secondary" size="lg" className="flex-shrink-0 w-full sm:w-auto text-center font-bold">
            <span>Submit Your Case Now</span>
          </CTAButton>
        </div>
      </Container>
    </section>
  );
}
