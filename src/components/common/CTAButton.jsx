"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowRight, ShieldCheck } from "lucide-react";
import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export default function CTAButton({
  children = "Free Case Review",
  href = "#contact",
  variant = "primary",
  size = "lg",
  showShield = false,
  className = "",
  onClick,
}) {
  const isPrimary = variant === "primary";

  return (
    <div className="relative inline-flex group">
      {/* Glow Effect */}
      {isPrimary && (
        <div className="absolute -inset-1 bg-gradient-to-r from-primary via-secondary to-primary rounded-btn blur-lg opacity-70 group-hover:opacity-100 transition duration-500 group-hover:duration-200 animate-pulse"></div>
      )}
      
      <motion.a
        href={href}
        onClick={onClick}
        whileHover={{ scale: 1.03, y: -2 }}
        whileTap={{ scale: 0.98 }}
        transition={{ type: "spring", stiffness: 400, damping: 25 }}
        className={twMerge(
          clsx(
            "relative inline-flex items-center justify-center gap-3 font-bold rounded-btn transition-all duration-300 shadow-floating cursor-pointer select-none",
            isPrimary
              ? "bg-primary text-white hover:bg-primary-dark border border-white/20"
              : "bg-secondary text-dark hover:bg-secondary-hover border border-dark/10",
            size === "lg" ? "px-8 py-4 text-base sm:text-lg" : "px-6 py-3.5 text-sm sm:text-base",
            className
          )
        )}
      >
        {showShield && <ShieldCheck className="w-5 h-5 text-secondary animate-bounce" />}
        <span>{children}</span>
        <ArrowRight className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-1.5" />
      </motion.a>
    </div>
  );
}
