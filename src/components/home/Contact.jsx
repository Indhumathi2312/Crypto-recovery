"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Shield, Lock, Send, CheckCircle2, AlertCircle, Phone, Mail, Clock, ArrowRight } from "lucide-react";
import Container from "../common/Container";
import CTAButton from "../common/CTAButton";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    assetType: "Bitcoin (BTC)",
    estimatedAmount: "",
    message: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [caseId, setCaseId] = useState("CR-8942");
  const [error, setError] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      setError("Please complete all required fields (Name, Email, Case Details).");
      return;
    }
    setError("");
    setIsSubmitting(true);

    const generatedId = `CR-${Math.floor(1000 + Math.random() * 9000)}`;

    setTimeout(() => {
      setCaseId(generatedId);
      setIsSubmitting(false);
      setIsSubmitted(true);
    }, 1500);
  };

  // Config arrays mapped to minimize code weight
  const contactInfoCards = [
    { icon: Clock, title: "2-Hour Emergency Action Desk", desc: "Our forensic team monitors intake reports 24/7 for rapid exchange freeze requests." },
    { icon: Lock, title: "100% Attorney-Client Confidentiality", desc: "All submitted transaction hashes and personal details are protected under NDA." },
    { icon: Shield, title: "No Upfront Financial Risk", desc: "We operate on a strictly result-based restitution model. No recovery, no fee." },
  ];

  const inputFields = [
    { name: "name", label: "FULL NAME *", type: "text", placeholder: "John Doe", required: true, colSpan: "sm:col-span-1" },
    { name: "email", label: "EMAIL ADDRESS *", type: "email", placeholder: "john@example.com", required: true, colSpan: "sm:col-span-1" },
    { name: "phone", label: "PHONE NUMBER", type: "tel", placeholder: "+1 (555) 000-0000", required: false, colSpan: "sm:col-span-1" },
    { name: "estimatedAmount", label: "ESTIMATED LOSS (USD)", type: "text", placeholder: "e.g. $45,000", required: false, colSpan: "sm:col-span-1" },
  ];

  const assetOptions = [
    "Bitcoin (BTC)",
    "Ethereum (ETH)",
    "USDT / USDC Stablecoins",
    "Solana / Other Tokens",
    "DeFi / Smart Contract Hack",
    "Multiple Assets / Exchange Compromise"
  ];

  return (
    <section id="contact" className="py-24 md:py-36 bg-[#F4F4F6] relative overflow-hidden text-dark scroll-mt-20">
      {/* Ambient Decorative Glow */}
      <div className="absolute top-1/2 left-10 w-96 h-96 bg-[#3E38F5]/5 rounded-full blur-[140px] pointer-events-none"></div>

      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Left Column: Headline & Info Cards (Wunder Light Grey Cards #EBEBEF) */}
          <motion.div
            className="lg:col-span-5 flex flex-col items-start text-left"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <p className="text-xs sm:text-sm font-bold uppercase tracking-[0.2em] text-[#3E38F5] mb-3 font-mono flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#3E38F5] animate-ping flex-shrink-0"></span>
              <span>SECURE CASE INTAKE</span>
            </p>

            <h2 className="text-3xl sm:text-4xl lg:text-[48px] font-serif font-bold text-[#10131A] leading-tight mb-6">
              Start Your Recovery Today. <span className="text-[#3E38F5]">Reclaim Your Assets.</span>
            </h2>

            <p className="text-sm sm:text-base text-text leading-relaxed mb-8">
              Do not let illicit actors retain your digital wealth. Fill out our encrypted forensic evaluation form. A senior blockchain investigator will analyze your transaction hashes and reach out within 2 hours.
            </p>

            {/* Info Cards rendered via map function */}
            <div className="w-full space-y-4">
              {contactInfoCards.map((info, idx) => (
                <div key={idx} className="bg-[#EBEBEF] rounded-[32px] p-6 border border-[#E2E2E6] flex items-start gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-[#3E38F5] text-white flex items-center justify-center flex-shrink-0 shadow-md">
                    <info.icon className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-base font-serif font-bold text-[#10131A] mb-1">{info.title}</h4>
                    <p className="text-xs sm:text-sm text-text leading-relaxed font-sans">{info.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right Column: Wunder Template Intake Form Card (#EBEBEF rounded-[32px] with underline inputs) */}
          <motion.div
            className="lg:col-span-7"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <div className="bg-[#EBEBEF] rounded-[32px] p-8 sm:p-12 border border-[#E2E2E6] shadow-xl relative overflow-hidden">
              
              <AnimatePresence mode="wait">
                {isSubmitted ? (
                  /* Success Confirmation State */
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    className="text-center py-12 px-4"
                  >
                    <div className="w-20 h-20 bg-[#D8FF4D] text-[#10131A] rounded-3xl flex items-center justify-center mx-auto mb-6 shadow-lg border-2 border-[#3E38F5]">
                      <CheckCircle2 className="w-10 h-10 text-[#3E38F5]" />
                    </div>
                    
                    <span className="text-xs font-mono font-bold uppercase tracking-widest text-[#3E38F5] bg-[#3E38F5]/10 px-3.5 py-1.5 rounded-full inline-block mb-3">
                      Case #{caseId} Assigned
                    </span>

                    <h3 className="text-2xl sm:text-3xl font-serif font-bold text-[#10131A] mb-4">
                      Forensic Tracing Initiated
                    </h3>

                    <p className="text-sm sm:text-base text-text max-w-md mx-auto mb-8 leading-relaxed">
                      Your encrypted case file has been transmitted to our senior investigative desk. An assigned forensic analyst is currently reviewing your transaction signatures and will contact you via email shortly.
                    </p>

                    <div className="bg-white rounded-2xl p-6 border border-[#E2E2E6] max-w-sm mx-auto text-left mb-8 shadow-sm">
                      <div className="text-xs font-mono text-gray-500 mb-1">NEXT ACTION STEP:</div>
                      <div className="text-sm font-bold text-[#10131A] flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                        <span>Preliminary Exchange Freeze Inquiry</span>
                      </div>
                    </div>

                    <button
                      onClick={() => {
                        setIsSubmitted(false);
                        setFormData({ name: "", email: "", phone: "", assetType: "Bitcoin (BTC)", estimatedAmount: "", message: "" });
                      }}
                      className="text-xs font-mono font-bold text-[#3E38F5] hover:underline cursor-pointer"
                    >
                      ← Submit Another Investigation Inquiry
                    </button>
                  </motion.div>
                ) : (
                  /* Form Input State (Wunder Underline Inputs with Royal Blue Labels) */
                  <motion.form
                    key="form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onSubmit={handleSubmit}
                    className="space-y-6"
                  >
                    <div className="border-b border-[#E2E2E6] pb-4 mb-6">
                      <h3 className="text-2xl font-serif font-bold text-[#10131A]">
                        Request Confidential Assessment
                      </h3>
                      <p className="text-xs sm:text-sm text-text mt-1 font-mono">
                        No financial obligation required until asset recovery is finalized.
                      </p>
                    </div>

                    {/* Error Notice */}
                    {error && (
                      <div className="p-4 bg-red-500/10 border border-red-500/30 rounded-2xl flex items-center gap-3 text-red-600 text-xs sm:text-sm font-medium">
                        <AlertCircle className="w-5 h-5 flex-shrink-0" />
                        <span>{error}</span>
                      </div>
                    )}

                    {/* Standard Text Inputs mapped to minimize code weight */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      {inputFields.map((field) => (
                        <div key={field.name} className={field.colSpan}>
                          <label className="block text-xs font-mono font-bold uppercase tracking-wider text-[#3E38F5] mb-1.5">
                            {field.label}
                          </label>
                          <input
                            type={field.type}
                            name={field.name}
                            value={formData[field.name]}
                            onChange={handleChange}
                            placeholder={field.placeholder}
                            required={field.required}
                            className="w-full bg-transparent border-b border-[#C2C2C6] focus:border-[#3E38F5] py-2.5 text-[#10131A] placeholder:text-gray-400 text-sm sm:text-base font-sans focus:outline-none transition-colors"
                          />
                        </div>
                      ))}
                    </div>

                    {/* Asset Type Select Dropdown */}
                    <div>
                      <label className="block text-xs font-mono font-bold uppercase tracking-wider text-[#3E38F5] mb-1.5">
                        PRIMARY ASSET COMPROMISED *
                      </label>
                      <select
                        name="assetType"
                        value={formData.assetType}
                        onChange={handleChange}
                        className="w-full bg-transparent border-b border-[#C2C2C6] focus:border-[#3E38F5] py-2.5 text-[#10131A] text-sm sm:text-base font-sans focus:outline-none transition-colors cursor-pointer"
                      >
                        {assetOptions.map((opt, i) => (
                          <option key={i} value={opt} className="bg-white text-dark py-1">
                            {opt}
                          </option>
                        ))}
                      </select>
                    </div>

                    {/* Message / Transaction Hashes Textarea */}
                    <div>
                      <label className="block text-xs font-mono font-bold uppercase tracking-wider text-[#3E38F5] mb-1.5">
                        CASE SUMMARY & TRANSACTION HASHES (TXID) *
                      </label>
                      <textarea
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        rows={4}
                        placeholder="Please describe the incident, platform/exchange involved, and paste any known transaction hashes (e.g., 0x7a2... or Bitcoin TxID)..."
                        required
                        className="w-full bg-transparent border-b border-[#C2C2C6] focus:border-[#3E38F5] py-2.5 text-[#10131A] placeholder:text-gray-400 text-sm sm:text-base font-sans focus:outline-none transition-colors resize-y"
                      ></textarea>
                    </div>

                    {/* Submit Button (Wunder Royal Blue Rounded-[16px]) */}
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full bg-[#3E38F5] hover:bg-[#2923D2] text-white font-bold text-base py-4 rounded-[16px] shadow-lg shadow-[#3E38F5]/25 transition duration-200 flex items-center justify-center gap-2.5 disabled:opacity-50 cursor-pointer mt-8"
                    >
                      {isSubmitting ? (
                        <>
                          <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                          <span>Encrypting Case Data...</span>
                        </>
                      ) : (
                        <>
                          <span>Submit Forensic Case Review</span>
                          <ArrowRight className="w-5 h-5" />
                        </>
                      )}
                    </button>

                    <p className="text-[11px] font-mono text-gray-500 text-center mt-3">
                      🔒 Protected by 256-bit SSL Encryption & Strict Attorney-Client Privilege
                    </p>
                  </motion.form>
                )}
              </AnimatePresence>

            </div>
          </motion.div>

        </div>
      </Container>
    </section>
  );
}
