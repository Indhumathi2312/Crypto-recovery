"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus, ArrowRight } from "lucide-react";
import Container from "../common/Container";
import { faqData } from "@/data/faq";

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(0); // First item open by default

  const toggleAccordion = (index) => {
    setOpenIndex(openIndex === index ? -1 : index);
  };

  return (
    <section id="faq" className="py-24 md:py-36 bg-white relative overflow-hidden scroll-mt-20">
      <Container>
        {/* Section Header (Wunder Template Aesthetic) */}
        <div className="text-center max-w-2xl mx-auto mb-14 sm:mb-16">
          <p className="text-xs sm:text-sm font-bold uppercase tracking-[0.2em] text-[#3E38F5] mb-3 font-mono flex items-center justify-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#3E38F5] animate-ping flex-shrink-0"></span>
            <span>FAQS & TRANSPARENCY</span>
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-[48px] font-bold text-[#10131A] tracking-tight leading-tight">
            Frequently Asked Questions.
          </h2>
          <p className="text-sm sm:text-base text-text mt-4 leading-relaxed">
            We believe absolute transparency is the foundation of legal crypto asset recovery. Here are answers to common questions regarding our methods, timeframes, and zero upfront fee policy.
          </p>
        </div>

        {/* Single Wrapper Card with Rounded-[32px] and Thin Borders (Wunder Signature Accordion Style) */}
        <div className="max-w-4xl mx-auto rounded-[32px] border border-[#E2E2E6] overflow-hidden shadow-soft bg-white">
          {faqData.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={idx}
                className={`transition-colors duration-300 border-b border-[#E2E2E6] last:border-b-0 ${
                  isOpen ? "bg-[#F4F4F6]" : "bg-white hover:bg-gray-50/50"
                }`}
              >
                <button
                  onClick={() => toggleAccordion(idx)}
                  className="w-full px-6 sm:px-10 py-6 sm:py-7 text-left flex items-center justify-between gap-6 focus:outline-none group cursor-pointer"
                  aria-expanded={isOpen}
                >
                  <span className="font-serif text-lg sm:text-xl font-bold text-[#10131A] group-hover:text-[#3E38F5] transition-colors">
                    {faq.question}
                  </span>
                  
                  {/* Toggle Icon: Royal Blue Circle (+) when closed, Solid Black Circle with Lime (-) when open */}
                  <div
                    className={`w-9 h-9 sm:w-10 sm:h-10 rounded-full flex items-center justify-center flex-shrink-0 transition-all duration-300 shadow-sm ${
                      isOpen
                        ? "bg-[#0B0B0C] text-[#D8FF4D]"
                        : "bg-[#3E38F5] text-white group-hover:scale-105"
                    }`}
                  >
                    {isOpen ? <Minus className="w-5 h-5" /> : <Plus className="w-5 h-5" />}
                  </div>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: "easeInOut" }}
                      className="overflow-hidden"
                    >
                      <div className="px-6 sm:px-10 pt-1 pb-8 text-sm sm:text-base text-text leading-relaxed font-sans border-t border-[#E2E2E6]/60">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

        {/* Bottom Consultation Link */}
        <div className="text-center mt-12">
          <span className="text-sm text-text">Have a case-specific question not listed here? </span>
          <a
            href="#contact"
            className="text-sm font-bold font-mono text-[#3E38F5] hover:underline inline-flex items-center gap-1 mt-2 sm:mt-0 ml-1 group cursor-pointer"
          >
            <span>Ask A Senior Forensic Analyst</span>
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </a>
        </div>
      </Container>
    </section>
  );
}
