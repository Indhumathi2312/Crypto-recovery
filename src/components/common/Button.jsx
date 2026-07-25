"use client";

import React from "react";
import { motion } from "framer-motion";
import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export default function Button({
  children,
  variant = "primary",
  size = "md",
  icon: Icon,
  iconPosition = "right",
  className = "",
  href,
  onClick,
  type = "button",
  disabled = false,
  ...props
}) {
  const baseStyles = "inline-flex items-center justify-center gap-2.5 font-semibold rounded-btn transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 cursor-pointer select-none";

  const variants = {
    primary: "bg-primary text-white hover:bg-primary-dark shadow-soft hover:shadow-hover focus:ring-primary",
    secondary: "bg-secondary text-dark hover:bg-secondary-hover shadow-soft hover:shadow-hover focus:ring-secondary font-bold",
    outline: "border-2 border-border text-dark hover:border-primary hover:text-primary bg-transparent focus:ring-primary",
    dark: "bg-dark text-white hover:bg-dark-card shadow-soft hover:shadow-hover focus:ring-dark",
    glass: "bg-white/80 backdrop-blur-md text-dark border border-white/60 hover:bg-white shadow-glass focus:ring-primary",
    ghost: "bg-transparent text-text hover:text-primary hover:bg-primary/5 focus:ring-primary",
  };

  const sizes = {
    sm: "text-xs px-4 py-2.5 rounded-xl",
    md: "text-sm sm:text-base px-6 py-3.5",
    lg: "text-base sm:text-lg px-8 py-4",
    xl: "text-lg sm:text-xl px-10 py-5 font-bold",
  };

  const combinedClassName = twMerge(clsx(baseStyles, variants[variant], sizes[size], disabled && "opacity-60 cursor-not-allowed pointer-events-none", className));

  const content = (
    <>
      {Icon && iconPosition === "left" && <Icon className="w-5 h-5 flex-shrink-0" />}
      <span>{children}</span>
      {Icon && iconPosition === "right" && <Icon className="w-5 h-5 flex-shrink-0 transition-transform group-hover:translate-x-1" />}
    </>
  );

  const motionProps = !disabled ? {
    whileHover: { scale: 1.02, y: -2 },
    whileTap: { scale: 0.98 },
    transition: { type: "spring", stiffness: 400, damping: 25 },
  } : {};

  if (href) {
    return (
      <motion.a
        href={href}
        className={clsx(combinedClassName, "group")}
        onClick={onClick}
        {...motionProps}
        {...props}
      >
        {content}
      </motion.a>
    );
  }

  return (
    <motion.button
      type={type}
      className={clsx(combinedClassName, "group")}
      onClick={onClick}
      disabled={disabled}
      {...motionProps}
      {...props}
    >
      {content}
    </motion.button>
  );
}
