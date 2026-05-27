"use client";

import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { cn } from "@/lib/utils";

interface AuroraBackgroundProps {
  children: React.ReactNode;
  className?: string;
  containerClassName?: string;
}

export function AuroraBackground({
  children,
  className,
  containerClassName,
}: AuroraBackgroundProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: false });

  return (
    <div
      ref={ref}
      className={cn(
        "relative min-h-screen w-full overflow-hidden bg-[#0a0a0a]",
        containerClassName
      )}
    >
      {/* Aurora gradient orbs */}
      <motion.div
        className="absolute -top-1/4 -left-1/4 w-[80%] h-[80%] rounded-full opacity-60"
        style={{
          background:
            "radial-gradient(ellipse at 30% 20%, rgba(201,165,90,0.2) 0%, transparent 60%)",
          filter: "blur(100px)",
        }}
        animate={{
          x: [0, 120, -60, 0],
          y: [0, -80, 60, 0],
          scale: [1, 1.1, 0.95, 1],
        }}
        transition={{
          duration: 25,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      <motion.div
        className="absolute -bottom-1/4 -right-1/4 w-[70%] h-[70%] rounded-full opacity-50"
        style={{
          background:
            "radial-gradient(ellipse at 70% 80%, rgba(147, 112, 219, 0.15) 0%, transparent 60%)",
          filter: "blur(100px)",
        }}
        animate={{
          x: [0, -100, 80, 0],
          y: [0, 60, -80, 0],
          scale: [1, 0.9, 1.1, 1],
        }}
        transition={{
          duration: 30,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      <motion.div
        className="absolute top-1/3 -right-1/6 w-[50%] h-[50%] rounded-full opacity-40"
        style={{
          background:
            "radial-gradient(ellipse, rgba(59, 130, 246, 0.12) 0%, transparent 60%)",
          filter: "blur(100px)",
        }}
        animate={{
          x: [0, 60, -40, 0],
          y: [0, -40, 60, 0],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 2,
        }}
      />

      <motion.div
        className="absolute bottom-1/3 left-1/4 w-[40%] h-[40%] rounded-full opacity-40"
        style={{
          background:
            "radial-gradient(ellipse, rgba(201,165,90,0.1) 0%, rgba(245,158,11,0.08) 40%, transparent 60%)",
          filter: "blur(80px)",
        }}
        animate={{
          x: [0, -80, 40, 0],
          y: [0, 40, -60, 0],
          scale: [1, 1.15, 0.95, 1],
        }}
        transition={{
          duration: 22,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 5,
        }}
      />

      {/* Subtle grid overlay */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      {/* Vignette */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-transparent to-[#0a0a0a] opacity-60" />

      {/* Content */}
      <motion.div
        className={cn("relative z-10", className)}
        initial={{ opacity: 0 }}
        animate={isInView ? { opacity: 1 } : { opacity: 0 }}
        transition={{ duration: 1.2 }}
      >
        {children}
      </motion.div>
    </div>
  );
}
