"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Shield, Menu, X, ArrowRight } from "lucide-react";
import Container from "./Container";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "Services", href: "/#services" },
  { name: "Why Us", href: "/#why-us" },
  { name: "Process", href: "/#process" },
  { name: "Testimonials", href: "/#testimonials" },
  { name: "Pricing", href: "/#pricing" },
  { name: "FAQ", href: "/#faq" },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("Home");

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 30) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }

      // Active section detection
      const scrollPosition = window.scrollY + 250;
      const sections = ["services", "process", "why-us", "testimonials", "pricing", "faq", "contact"];
      
      if (window.scrollY < 300) {
        setActiveSection("Home");
        return;
      }

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            const matchedLink = navLinks.find(link => link.href === `#${section}` || link.href === `/#${section}`);
            if (matchedLink) {
              setActiveSection(matchedLink.name);
            }
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Use solid theme if scrolled OR if mobile drawer is open at the top
  const isSolid = isScrolled || mobileMenuOpen;

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isSolid
          ? "bg-white/95 backdrop-blur-md py-3.5 sm:py-4 shadow-soft border-b border-border/80"
          : "bg-transparent py-5 sm:py-6"
      }`}
    >
      <Container>
        <nav className="flex items-center justify-between">
          {/* Left: Brand Logo */}
          <a href="#" className="flex items-center gap-2.5 sm:gap-3 group flex-shrink-0">
            <div className={`w-10 h-10 sm:w-11 sm:h-11 rounded-2xl flex items-center justify-center shadow-md group-hover:scale-105 transition-all duration-300 border flex-shrink-0 ${
              isSolid
                ? "bg-gradient-to-br from-[#10131A] via-[#1a2130] to-primary text-white border-white/10"
                : "bg-white text-[#10131A] border-white/20"
            }`}>
              <Shield className={`w-5 h-5 sm:w-6 sm:h-6 ${isSolid ? "text-secondary fill-secondary/20" : "text-primary fill-primary/20"}`} />
            </div>
            <div className="flex flex-col">
              <span className={`font-serif text-xl sm:text-2xl font-bold tracking-tight transition-colors flex items-center gap-1 ${
                isSolid ? "text-dark" : "text-white"
              }`}>
                Crypto<span className={isSolid ? "text-primary" : "text-secondary"}>Recover</span>
              </span>
              <span className={`text-[9px] sm:text-[10px] font-bold uppercase tracking-widest -mt-1 font-mono transition-colors ${
                isSolid ? "text-text" : "text-gray-300"
              }`}>
                Asset Restitution
              </span>
            </div>
          </a>

          {/* Center: Free-Floating Clean Navigation Menu (Wunder Style) */}
          <div className="hidden lg:flex items-center gap-6 xl:gap-9">
            {navLinks.map((link) => {
              const isActive = activeSection === link.name;
              return (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setActiveSection(link.name)}
                  className={`relative py-2 text-sm font-semibold tracking-wide transition-colors duration-200 flex items-center gap-1 group whitespace-nowrap ${
                    isSolid
                      ? isActive ? "text-primary font-bold" : "text-text hover:text-dark"
                      : isActive ? "text-secondary font-bold" : "text-gray-200 hover:text-white"
                  }`}
                >
                  <span>{link.name}</span>
                  
                  {/* Active / Hover Underline Indicator */}
                  <span
                    className={`absolute bottom-0 left-0 w-full h-0.5 rounded-full transition-all duration-300 ${
                      isSolid
                        ? isActive ? "bg-primary scale-x-100" : "bg-dark scale-x-0 group-hover:scale-x-100"
                        : isActive ? "bg-secondary scale-x-100" : "bg-white scale-x-0 group-hover:scale-x-100"
                    }`}
                  />
                </a>
              );
            })}
          </div>

          {/* Right: CTA Button */}
          <div className="hidden sm:flex items-center gap-4 flex-shrink-0">
            <a
              href="/#contact"
              className={`relative inline-flex items-center justify-center gap-2 px-6 xl:px-7 py-3 rounded-xl font-bold text-xs xl:text-sm shadow-md transition-all duration-300 group overflow-hidden whitespace-nowrap ${
                isSolid
                  ? "bg-[#10131A] text-white hover:bg-primary hover:shadow-lg"
                  : "bg-secondary text-[#10131A] hover:bg-white hover:shadow-lg"
              }`}
            >
              <span className="relative z-10">Free Consultation</span>
              <ArrowRight className={`w-4 h-4 relative z-10 transition-transform duration-300 group-hover:translate-x-1 ${
                isSolid ? "text-secondary" : "text-[#10131A]"
              }`} />
            </a>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className={`lg:hidden p-2.5 rounded-xl transition-colors focus:outline-none flex-shrink-0 ${
              isSolid
                ? "bg-gray text-dark hover:bg-border/80"
                : "bg-white/10 text-white hover:bg-white/20"
            }`}
            aria-label="Toggle Navigation Menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </nav>
      </Container>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="lg:hidden bg-white border-b border-border shadow-2xl overflow-hidden px-4 sm:px-6 pt-4 pb-6 mt-3.5"
          >
            <div className="flex flex-col gap-1 max-w-lg mx-auto">
              {navLinks.map((link) => {
                const isActive = activeSection === link.name;
                return (
                  <a
                    key={link.name}
                    href={link.href}
                    onClick={() => {
                      setActiveSection(link.name);
                      setMobileMenuOpen(false);
                    }}
                    className={`px-4 py-3 rounded-xl text-base font-bold transition-all flex items-center justify-between ${
                      isActive
                        ? "bg-primary/10 text-primary pl-6"
                        : "text-dark hover:bg-gray hover:pl-6"
                    }`}
                  >
                    <span>{link.name}</span>
                    {isActive && <span className="w-2 h-2 rounded-full bg-primary" />}
                  </a>
                );
              })}
              <div className="pt-4 mt-2 border-t border-border/80 flex flex-col sm:hidden">
                <a
                  href="/#contact"
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-full py-3.5 rounded-xl bg-[#10131A] text-white font-bold text-sm flex items-center justify-center gap-2 shadow-md"
                >
                  <span>Free Consultation</span>
                  <ArrowRight className="w-4 h-4 text-secondary" />
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
