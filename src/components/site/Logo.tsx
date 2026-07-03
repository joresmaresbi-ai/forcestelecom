"use client";

import Image from "next/image";
import { cn } from "@/lib/utils";
import { LOGO_SRC } from "@/lib/site-data";

interface LogoProps {
  size?: "sm" | "xl";
  className?: string;
}

export function Logo({ size = "sm", className }: LogoProps) {
  return (
    <Image
      src={LOGO_SRC}
      alt="FORCE TELECOMS"
      width={size === "xl" ? 120 : 44}
      height={size === "xl" ? 120 : 44}
      className={cn(
        "object-cover mix-blend-screen transition-transform duration-300",
        size === "xl" ? "fp-logo-xl" : "fp-logo",
        className
      )}
      priority
    />
  );
}
