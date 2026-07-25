import React from "react";
import Badge from "./Badge";
import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export default function SectionTitle({
  badge,
  title,
  subtitle,
  align = "center",
  badgeVariant = "primary",
  dark = false,
  className = "",
}) {
  return (
    <div
      className={twMerge(
        clsx(
          "max-w-3xl mb-12 sm:mb-16",
          align === "center" ? "mx-auto text-center flex flex-col items-center" : "text-left flex flex-col items-start",
          className
        )
      )}
    >
      {badge && (
        <div className="mb-4">
          <Badge variant={badgeVariant}>{badge}</Badge>
        </div>
      )}
      <h2
        className={clsx(
          "text-3xl sm:text-4xl md:text-5xl lg:text-[52px] font-serif leading-tight sm:leading-[1.15] mb-4 tracking-tight",
          dark ? "text-white" : "text-dark"
        )}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={clsx(
            "text-base sm:text-lg md:text-xl font-normal leading-relaxed max-w-2xl",
            dark ? "text-gray/80" : "text-text"
          )}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
