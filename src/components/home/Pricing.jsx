"use client";

import React from "react";
import { motion } from "framer-motion";
import { CheckCircle2, ArrowRight, ShieldCheck } from "lucide-react";
import Container from "../common/Container";
import CTAButton from "../common/CTAButton";
import { pricingData } from "@/data/pricing";

export default function Pricing() {
  return (
    <section id="pricing" className="py-24 md:py-36 bg-white text-dark relative overflow-hidden scroll-mt-20">
      {/* Subtle Ambient Glow */}
      <div className="absolute top-1/2 right-10 w-96 h-96 bg-primary/5 rounded-full blur-[140px] pointer-events-none"></div>
      <div className="absolute bottom-10 left-10 w-80 h-80 bg-secondary/15 rounded-full blur-[120px] pointer-events-none"></div>

      <Container>
        {/* Top Section Header (Wunder Template Aesthetic) */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-12 lg:mb-16">
          <div>
            <p className="text-xs sm:text-sm font-bold uppercase tracking-[0.2em] text-[#3E38F5] mb-3 font-mono flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#3E38F5] animate-ping flex-shrink-0"></span>
              <span>RESTITUTION FEE STRUCTURE</span>
            </p>
            <h2 className="text-3xl sm:text-4xl lg:text-[48px] font-serif font-bold text-[#10131A] leading-tight max-w-2xl">
              No Upfront Financial Risk. Result-Based Recovery Pricing.
            </h2>
          </div>
          <CTAButton href="#contact" variant="primary" size="lg" className="flex-shrink-0 font-bold shadow-lg shadow-[#3E38F5]/25">
            <span>Consult A Specialist</span>
          </CTAButton>
        </div>

        {/* Pricing Cards Grid (Wunder Light Grey #F4F4F6 Cards with map function to minimize code weight) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {pricingData.map((plan, idx) => (
            <motion.div
              key={plan.id}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.15 }}
              className={`bg-[#F4F4F6] rounded-[32px] p-8 lg:p-10 flex flex-col justify-between relative overflow-hidden transition-all duration-300 ${
                plan.popular
                  ? "border-2 border-[#3E38F5]/50 shadow-xl bg-gradient-to-b from-[#F4F4F6] to-[#ebebeF]"
                  : "border border-border/80 hover:shadow-hover"
              }`}
            >
              {/* Popular Badge */}
              {plan.popular && (
                <div className="absolute top-6 right-6">
                  <span className="text-[10px] font-mono font-bold bg-[#3E38F5] text-[#D8FF4D] px-3.5 py-1 rounded-full uppercase tracking-wider shadow-md">
                    Most Popular
                  </span>
                </div>
              )}

              {/* Card Content Top */}
              <div>
                {/* Price Display */}
                <div className="flex items-baseline gap-1.5">
                  <span className="text-4xl lg:text-5xl font-serif font-bold tracking-tight text-[#10131A]">
                    {plan.price}
                  </span>
                  <span className="text-sm font-mono font-medium text-gray-500">
                    {plan.period}
                  </span>
                </div>

                {/* Success Fee Highlight Tag */}
                <div className="mt-2.5 inline-block px-3 py-1 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-emerald-600 font-mono text-xs font-bold">
                  {plan.feeText}
                </div>

                {/* Package Name */}
                <h3 className="text-2xl lg:text-3xl font-serif font-bold text-[#10131A] mt-5">
                  {plan.name}
                </h3>

                {/* Description */}
                <p className="text-sm text-text mt-2.5 leading-relaxed">
                  {plan.description}
                </p>

                {/* Divider Line */}
                <hr className="border-t border-[#E2E2E6] my-6" />

                {/* Features Header */}
                <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-[#10131A] mb-4 flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-[#3E38F5]" />
                  <span>What&apos;s Included?</span>
                </h4>

                {/* Features List rendered via map function */}
                <ul className="space-y-3.5">
                  {plan.features.map((feature, i) => (
                    <li key={i} className="flex items-start gap-3 text-sm font-medium text-[#10131A]">
                      <CheckCircle2 className="w-5 h-5 text-[#3E38F5] flex-shrink-0 mt-0.5" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Card Action Bottom */}
              <div className="mt-10 pt-4 border-t border-border/40">
                <CTAButton
                  href="#contact"
                  variant={plan.popular ? "primary" : "outline"}
                  size="lg"
                  className="w-full justify-center font-bold"
                >
                  <span>Start Free Case Review</span>
                </CTAButton>
                <p className="text-[11px] font-mono text-gray-500 text-center mt-3">
                  *No upfront financial obligation required
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Wunder Signature Lime Green Custom Banner (#D8FF4D) */}
        <div className="w-full bg-[#D8FF4D] py-6 px-8 rounded-[24px] flex flex-col sm:flex-row justify-center items-center gap-3 sm:gap-6 text-center shadow-lg border border-[#3E38F5]/10">
          <span className="text-base sm:text-lg font-bold text-[#10131A] font-serif">
            Need an emergency expedited asset freeze or corporate consultation?
          </span>
          <a
            href="#contact"
            className="text-base font-bold font-mono text-[#3E38F5] hover:underline flex items-center gap-1.5 group cursor-pointer whitespace-nowrap"
          >
            <span>Speak With A Senior Partner</span>
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </a>
        </div>
      </Container>
    </section>
  );
}
