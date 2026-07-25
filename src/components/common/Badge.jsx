import React from "react";
import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export default function Badge({ children, variant = "primary", className = "", showPulse = true }) {
  const baseStyles = "inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs md:text-sm font-medium tracking-wide uppercase shadow-sm transition-all duration-300";
  
  const variants = {
    primary: "bg-primary/10 text-primary border border-primary/20 hover:bg-primary/15",
    secondary: "bg-secondary/20 text-dark border border-secondary/40 hover:bg-secondary/30",
    dark: "bg-dark/10 text-dark border border-dark/20",
    light: "bg-white/10 text-white border border-white/20 backdrop-blur-md",
  };

  return (
    <span className={twMerge(clsx(baseStyles, variants[variant], className))}>
      {showPulse && (
        <span className="relative flex h-2 w-2">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-current opacity-75"></span>
          <span className="relative inline-flex rounded-full h-2 w-2 bg-current"></span>
        </span>
      )}
      {children}
    </span>
  );
}
