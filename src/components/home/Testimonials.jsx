"use client";

import React from "react";
import { motion } from "framer-motion";
import { Quote, CheckCircle, ArrowRight, ShieldCheck, Star } from "lucide-react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, EffectFade } from "swiper/modules";
import Container from "../common/Container";
import CTAButton from "../common/CTAButton";
import { testimonialsData } from "@/data/testimonials";

// Import Swiper styles
import "swiper/css";

export default function Testimonials() {
  // Config array for verification trust items rendered via map function to reduce code weight
  const trustBadges = [
    { label: "100% Verified Restitutions", color: "text-emerald-500" },
    { label: "Zero Upfront Fee Guarantee", color: "text-[#3E38F5]" },
    { label: "Court-Admissible Reports", color: "text-amber-500" },
  ];

  return (
    <section id="testimonials" className="py-24 md:py-36 bg-[#F4F4F6] relative overflow-hidden scroll-mt-20">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Wunder Template 2-Column Split Testimonial Card Area */}
          <motion.div
            className="lg:col-span-7 relative"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            {/* Background Offset Graphic Block (Wunder Signature Touch) */}
            <div className="absolute -left-3 -top-3 w-full h-full rounded-[36px] bg-gradient-to-br from-[#3E38F5]/20 to-secondary/30 -z-10 shadow-lg transform -rotate-1 border border-white/40 hidden sm:block"></div>

            {/* Dark Glass Graphic Container Behind Testimonial Card */}
            <div className="rounded-[32px] bg-gradient-to-br from-[#10131A] via-[#1a2130] to-[#10131A] p-6 sm:p-8 pb-20 sm:pb-24 text-white shadow-2xl border border-white/15 relative overflow-hidden">
              <div className="flex items-center justify-between pb-4 border-b border-white/10 mb-4">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-5 h-5 text-secondary" />
                  <span className="font-serif font-bold text-xs sm:text-sm tracking-wide text-white">
                    Verified Client Restitution Log
                  </span>
                </div>
                <span className="text-[10px] font-mono font-bold px-2.5 py-1 rounded-full bg-secondary/20 text-secondary border border-secondary/30">
                  SEC-AUDITED
                </span>
              </div>
              <p className="text-xs sm:text-sm text-gray-300 max-w-md">
                Every testimonial below represents a verified case file where compromised wallets, frozen accounts, or scam syndicates were successfully resolved.
              </p>
            </div>

            {/* Overlapping Crisp White Testimonial Card (Wunder Rounded-[32px] White Aesthetic) */}
            <div className="relative -mt-16 sm:-mt-20 mx-2 sm:mx-6 z-20">
              <Swiper
                modules={[Autoplay]}
                spaceBetween={24}
                slidesPerView={1}
                autoplay={{
                  delay: 6500,
                  disableOnInteraction: false,
                }}
                className="rounded-[32px] shadow-2xl"
              >
                {testimonialsData.map((testi) => (
                  <SwiperSlide key={testi.id}>
                    <div className="bg-white rounded-[32px] p-8 sm:p-10 border border-border/60 flex flex-col justify-between relative overflow-hidden min-h-[320px]">
                      
                      {/* Top Header: Recovery Amount Badge & Rating Stars */}
                      <div className="flex items-center justify-between gap-4 mb-4">
                        <span className="text-xs font-mono font-bold text-[#3E38F5] bg-[#3E38F5]/10 px-3.5 py-1.5 rounded-full border border-[#3E38F5]/20 flex items-center gap-1.5 shadow-sm">
                          <CheckCircle className="w-3.5 h-3.5 text-emerald-600 flex-shrink-0" />
                          <span>Recovered: {testi.recoveredAmount}</span>
                        </span>
                        
                        {/* Rating rendered via map function */}
                        <div className="flex items-center gap-1 text-amber-400">
                          {[...Array(testi.rating)].map((_, i) => (
                            <Star key={i} className="w-4 h-4 fill-current" />
                          ))}
                        </div>
                      </div>

                      {/* Main Quote Review (Serif Italic Typography) */}
                      <p className="font-serif text-lg sm:text-xl text-[#10131A] leading-relaxed italic my-6 flex-grow">
                        &ldquo;{testi.review}&rdquo;
                      </p>

                      {/* Bottom Client Avatar & Signature Wunder Royal Blue Quote Icon */}
                      <div className="flex items-center justify-between pt-6 border-t border-[#d8d9e0]">
                        <div className="flex items-center gap-3.5">
                          {/* Circular Avatar */}
                          <div className="w-12 h-12 rounded-full bg-[#3E38F5] text-white font-mono font-bold flex items-center justify-center shadow-md text-base flex-shrink-0 border-2 border-white">
                            {testi.avatar}
                          </div>
                          <div>
                            <h4 className="font-bold text-[#10131A] text-base leading-tight">
                              {testi.name}
                            </h4>
                            {/* Royal Blue Role Accent (Wunder Style) */}
                            <div className="text-xs font-mono font-bold text-[#3E38F5] mt-0.5">
                              {testi.role} • {testi.country}
                            </div>
                          </div>
                        </div>

                        {/* Large Quote Outline Icon in Royal Blue */}
                        <div className="w-12 h-12 rounded-2xl bg-[#3E38F5]/10 text-[#3E38F5] flex items-center justify-center flex-shrink-0 shadow-sm">
                          <Quote className="w-6 h-6" />
                        </div>
                      </div>

                    </div>
                  </SwiperSlide>
                ))}
              </Swiper>
            </div>

          </motion.div>

          {/* Right Column: Wunder Template Section Header & CTA Button */}
          <motion.div
            className="lg:col-span-5 flex flex-col items-start text-left"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            {/* Monospace Category Tag in Royal Blue */}
            <p className="text-xs sm:text-sm font-bold uppercase tracking-[0.2em] text-[#3E38F5] mb-3 font-mono">
              TESTIMONIALS
            </p>

            {/* Bold Dark Serif Headline */}
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-[46px] font-bold text-[#10131A] tracking-tight leading-tight mb-6">
              Positive Reviews From Verified Crypto Victims.
            </h2>

            {/* Description Paragraph */}
            <p className="text-sm sm:text-base md:text-lg text-text font-normal leading-relaxed mb-8">
              Discover how our forensic investigators and legal mediation teams helped private investors, DeFi users, and businesses recover their stolen cryptocurrency from complex global scams.
            </p>

            {/* Trust Badges rendered cleanly via map function to reduce code weight */}
            <div className="space-y-3 mb-10 w-full">
              {trustBadges.map(({ label, color }, idx) => (
                <div key={idx} className="flex items-center gap-3 text-xs sm:text-sm font-bold text-[#10131A]">
                  <CheckCircle className={`w-4 h-4 ${color} flex-shrink-0`} />
                  <span>{label}</span>
                </div>
              ))}
            </div>

            {/* Solid Royal Blue CTA Button (Wunder Style) */}
            <CTAButton href="#contact" variant="primary" size="lg" className="w-full sm:w-auto font-bold shadow-lg shadow-[#3E38F5]/25">
              <span>Request Your Free Case Review</span>
            </CTAButton>

          </motion.div>

        </div>
      </Container>
    </section>
  );
}
