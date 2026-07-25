"use client";

import React from "react";
import { motion } from "framer-motion";
import { Star, CheckCircle, ShieldCheck } from "lucide-react";
import { FaGoogle } from "react-icons/fa";
import Container from "../common/Container";

export default function Trusted() {
  const platforms = [
    {
      name: "Google Reviews",
      rating: "4.9 / 5.0",
      reviews: "450+ Verified Reviews",
      icon: <FaGoogle className="w-6 h-6 text-[#4285F4]" />,
      badge: "EXCELLENT",
      color: "border-[#4285F4]/30 bg-gradient-to-b from-[#4285F4]/5 to-transparent",
    },
    {
      name: "Trustpilot",
      rating: "4.8 / 5.0",
      reviews: "680+ Verified Reviews",
      icon: <Star className="w-6 h-6 text-[#00B67A] fill-[#00B67A]" />,
      badge: "TRUSTED",
      color: "border-[#00B67A]/30 bg-gradient-to-b from-[#00B67A]/5 to-transparent",
    },
    {
      name: "Sitejabber",
      rating: "4.9 / 5.0",
      reviews: "320+ Verified Reviews",
      icon: <CheckCircle className="w-6 h-6 text-[#FF6C00]" />,
      badge: "TOP RATED",
      color: "border-[#FF6C00]/30 bg-gradient-to-b from-[#FF6C00]/5 to-transparent",
    },
    {
      name: "BitcoinTalk",
      rating: "Official Forum",
      reviews: "Legendary Status Member",
      icon: <ShieldCheck className="w-6 h-6 text-[#F7931A]" />,
      badge: "VERIFIED",
      color: "border-[#F7931A]/30 bg-gradient-to-b from-[#F7931A]/5 to-transparent",
    },
    {
      name: "Reviews.io",
      rating: "4.9 / 5.0",
      reviews: "99% Recommendation Rate",
      icon: <Star className="w-6 h-6 text-[#3E38F5] fill-[#3E38F5]" />,
      badge: "VERIFIED",
      color: "border-[#3E38F5]/30 bg-gradient-to-b from-[#3E38F5]/5 to-transparent",
    },
  ];

  return (
    <section className="py-16 md:py-24 bg-white relative border-b border-[#E2E2E6]">
      <Container>
        {/* Wunder Template Monospace Tag & Headline */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <p className="text-xs sm:text-sm font-bold uppercase tracking-[0.2em] text-[#3E38F5] mb-2 font-mono flex items-center justify-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#3E38F5] animate-ping flex-shrink-0"></span>
            <span>THIRD-PARTY VERIFICATION</span>
          </p>
          <h3 className="text-2xl sm:text-3xl md:text-4xl font-serif font-bold text-[#10131A]">
            Recognized & Verified Across Global Platforms
          </h3>
        </div>

        {/* 5-Column Responsive Grid rendered via map function */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
          {platforms.map((plat, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.1 }}
              className={`p-6 rounded-[24px] bg-[#F4F4F6] border border-[#E2E2E6] hover:border-[#3E38F5]/40 hover:shadow-hover transition-all duration-300 flex flex-col justify-between items-center text-center relative group`}
            >
              <div className="absolute top-3 right-3 text-[10px] font-mono font-bold px-2 py-0.5 rounded-md bg-white text-[#10131A] shadow-xs border border-[#E2E2E6]">
                {plat.badge}
              </div>

              <div className="w-12 h-12 rounded-2xl bg-white shadow-sm flex items-center justify-center mb-4 mt-2 group-hover:scale-110 transition-transform">
                {plat.icon}
              </div>

              <div>
                <h4 className="text-base font-serif font-bold text-[#10131A] mb-1">{plat.name}</h4>
                <div className="text-lg font-bold font-mono text-[#3E38F5] mb-1">{plat.rating}</div>
                <p className="text-xs font-sans text-gray-500">{plat.reviews}</p>
              </div>

              <div className="flex items-center gap-1 mt-4 text-amber-400">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-3.5 h-3.5 fill-current" />
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Compliance Footer Banner */}
        <div className="mt-10 pt-8 border-t border-[#E2E2E6]/60 flex flex-wrap items-center justify-center gap-6 text-xs font-mono text-gray-500">
          <div className="flex items-center gap-2">
            <CheckCircle className="w-4 h-4 text-[#3E38F5]" />
            <span>SEC & CFTC Whistleblower Act Compliant</span>
          </div>
          <div className="hidden sm:block text-gray-300">•</div>
          <div className="flex items-center gap-2">
            <CheckCircle className="w-4 h-4 text-[#3E38F5]" />
            <span>GDPR & ISO-27001 Data Privacy Standards</span>
          </div>
          <div className="hidden sm:block text-gray-300">•</div>
          <div className="flex items-center gap-2">
            <CheckCircle className="w-4 h-4 text-[#3E38F5]" />
            <span>No Recovery, No Fee Legal Guarantee</span>
          </div>
        </div>
      </Container>
    </section>
  );
}
