"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion, useInView } from "framer-motion";
import Container from "../common/Container";
import { statsData } from "@/data/stats";

function AnimatedCounter({ value, prefix = "", suffix = "", duration = 2000 }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  useEffect(() => {
    if (!isInView) return;

    let startTime;
    let animationFrame;

    const animate = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const progress = timestamp - startTime;
      const percentage = Math.min(progress / duration, 1);
      
      const easeOut = 1 - Math.pow(1 - percentage, 3);
      const currentCount = Math.floor(easeOut * value);

      setCount(currentCount);

      if (percentage < 1) {
        animationFrame = requestAnimationFrame(animate);
      } else {
        setCount(value);
      }
    };

    animationFrame = requestAnimationFrame(animate);

    return () => cancelAnimationFrame(animationFrame);
  }, [isInView, value, duration]);

  return (
    <span ref={ref} className="font-serif font-bold text-4xl sm:text-5xl lg:text-[64px] text-white tracking-tight leading-none">
      {prefix}{count.toLocaleString()}{suffix}
    </span>
  );
}

export default function Stats() {
  return (
    <section className="py-16 md:py-24 bg-white relative overflow-hidden">
      <Container>
        {/* Full-Width Royal Blue Rounded-[32px] Card (Wunder Template Signature) */}
        <div className="bg-[#3E38F5] rounded-[32px] p-8 sm:p-14 lg:p-16 relative overflow-hidden shadow-2xl border border-white/10 text-white">
          
          {/* Subtle Ambient Glows & Grid inside card */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-secondary/20 rounded-full blur-[140px] pointer-events-none -z-0"></div>
          <div className="absolute bottom-0 left-0 w-80 h-80 bg-white/15 rounded-full blur-[120px] pointer-events-none -z-0"></div>
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff15_1px,transparent_1px),linear-gradient(to_bottom,#ffffff15_1px,transparent_1px)] bg-[size:3.5rem_3.5rem] opacity-25 pointer-events-none -z-0"></div>

          {/* Card Header */}
          <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16 relative z-10">
            <p className="text-xs sm:text-sm font-bold uppercase tracking-[0.2em] text-[#D8FF4D] mb-3 font-mono flex items-center justify-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#D8FF4D] animate-ping flex-shrink-0"></span>
              <span>VERIFIED RESTITUTION STATS</span>
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-[46px] font-bold text-white tracking-tight leading-tight">
              Our Global Crypto Recovery Track Record.
            </h2>
          </div>

          {/* 4 Counter Grid rendered cleanly via map function to reduce code weight */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-6 relative z-10">
            {statsData.map((stat, idx) => (
              <motion.div
                key={stat.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.15 }}
                className="flex flex-col items-center sm:items-start text-center sm:text-left p-6 rounded-2xl bg-white/10 backdrop-blur-md border border-white/15 hover:bg-white/15 transition-colors"
              >
                <div className="mb-3">
                  <AnimatedCounter
                    value={stat.value}
                    prefix={stat.prefix}
                    suffix={stat.suffix}
                  />
                </div>

                <div className="text-sm sm:text-base font-mono font-bold text-[#D8FF4D] mb-1 uppercase tracking-wider">
                  {stat.label}
                </div>

                <p className="text-xs text-gray-200 leading-relaxed font-sans">
                  {stat.description}
                </p>
              </motion.div>
            ))}
          </div>

        </div>
      </Container>
    </section>
  );
}
