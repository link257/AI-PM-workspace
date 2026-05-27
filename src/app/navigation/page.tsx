"use client";

import { useEffect, useRef } from "react";
import { motion, useInView } from "framer-motion";
import Link from "next/link";
import {
  ArrowRight,
  Sparkles,
  Pen,
  FileText,
  Clock,
  BookOpen,
  Code,
} from "lucide-react";
import { MovingBorder } from "@/components/ui/moving-border";

/* ── stagger animation helpers ── */
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15, delayChildren: 0.2 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.25, 0.4, 0.25, 1] as const },
  },
};

/* ── macaron pastel glow colors ── */
const CARD_COLORS = {
  prompt: ["#fecdd3", "#fda4af", "#fb7185"],
  notes: ["#a7f3d0", "#6ee7b7", "#34d399"],
  docs: ["#fde68a", "#fcd34d", "#fbbf24"],
};

export default function NavigationPage() {
  const catRef = useRef<HTMLDivElement>(null);
  const catInView = useInView(catRef, { once: true });

  /* Lottie player */
  useEffect(() => {
    if (customElements.get('lottie-player')) return;
    const existing = document.querySelector(
      'script[src*="@lottiefiles/lottie-player"]'
    );
    if (existing) return;
    const script = document.createElement("script");
    script.src =
      "https://unpkg.com/@lottiefiles/lottie-player@latest/dist/lottie-player.js";
    script.async = true;
    document.body.appendChild(script);
  }, []);

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#FDFBF7]">
      {/* ── 极淡暖色光晕层 ── */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden>
        <div className="absolute -top-1/3 -right-1/4 w-[50%] h-[50%] rounded-full bg-gradient-to-br from-amber-100/40 via-pink-100/30 to-transparent blur-[120px]" />
        <div className="absolute -bottom-1/3 -left-1/4 w-[45%] h-[45%] rounded-full bg-gradient-to-tr from-sky-100/30 via-rose-100/20 to-transparent blur-[120px]" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60%] h-[60%] rounded-full bg-gradient-to-r from-amber-50/20 via-pink-50/20 to-sky-50/20 blur-[100px]" />
      </div>

      {/* ── 主内容 ── */}
      <div className="relative z-10 mx-auto max-w-7xl px-6 py-8 h-screen">
        <motion.div
          className="grid grid-cols-1 lg:grid-cols-3 gap-5 h-full"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {/* ════════════════════════════════════════════
              1 号位 · 左侧大格子 — 猫咪 + 标题 + CTA
              ════════════════════════════════════════════ */}
          <motion.div
            ref={catRef}
            variants={itemVariants}
            className="col-span-1 lg:col-span-2 row-span-1 lg:row-span-2 relative overflow-hidden rounded-3xl border border-amber-100/50 bg-white/70 backdrop-blur-sm shadow-[0_8px_30px_rgb(0,0,0,0.04)] group"
          >
            {/* 马卡龙光晕 halo — 环绕猫咪 */}
            <motion.div
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full bg-gradient-to-r from-pink-200/20 via-amber-100/15 to-sky-200/15 blur-3xl"
              animate={{
                scale: [1, 1.08, 1],
                opacity: [0.4, 0.7, 0.4],
              }}
              transition={{
                duration: 6,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />

            {/* 内容区 */}
            <div className="relative z-10 flex flex-col items-center justify-center h-full px-8 lg:px-16 py-12 text-center">
              {/* 猫咪区 — 浮动 + 光环 */}
              <motion.div
                ref={catRef}
                initial={{ opacity: 0, scale: 0.85 }}
                animate={
                  catInView
                    ? { opacity: 1, scale: 1 }
                    : { opacity: 0, scale: 0.85 }
                }
                transition={{ delay: 0.3, duration: 0.9, ease: "easeOut" }}
                className="relative mb-5 lg:mb-7"
              >
                {/* 猫咪 halo 扩散光晕 */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-72 h-72 rounded-full bg-gradient-to-r from-pink-200/25 via-amber-100/15 to-sky-200/20 blur-[80px]" />
                </div>

                {/* 浮动猫咪 */}
                <motion.div
                  animate={{ y: [0, -10, 0] }}
                  transition={{
                    duration: 4,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="relative"
                >
                  {/* @ts-expect-error lottie-player is a custom web component */}
                  <lottie-player
                    src="https://lottie.host/8cf4ba71-e5fb-44f3-8134-178c4d389417/0CCsdcgNIP.json"
                    background="transparent"
                    speed="0.8"
                    style={{ width: "200px", height: "200px" }}
                    loop
                    autoplay
                  />
                </motion.div>
              </motion.div>

              {/* 标题 — 衬线体 + 深炭灰 */}
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={
                  catInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }
                }
                transition={{ delay: 0.7, duration: 0.8, ease: "easeOut" }}
                className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold tracking-tight text-gray-800 mb-4"
              >
                AI-PM 一站式平台
              </motion.h1>

              {/* 概述 */}
              <motion.p
                initial={{ opacity: 0, y: 16 }}
                animate={
                  catInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }
                }
                transition={{ delay: 0.9, duration: 0.8, ease: "easeOut" }}
                className="text-base md:text-lg text-gray-500 max-w-xl mb-10 leading-relaxed"
              >
                从灵感捕捉到需求落地 —— 融合 AI 驱动的
                Prompt 管理、闪念速记与智能文档协作，让产品经理的每一个想法都高效转化为行动。
              </motion.p>

              {/* CTA 按钮 — 深炭磨砂 */}
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={
                  catInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }
                }
                transition={{ delay: 1.1, duration: 0.8, ease: "easeOut" }}
              >
                <Link href="/">
                  <button
                    className="group/cta relative inline-flex items-center gap-2.5 rounded-xl bg-gray-800 px-7 py-3 text-sm font-medium text-white shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:bg-gray-700 hover:shadow-lg hover:shadow-gray-800/20 active:translate-y-0"
                  >
                    进入平台
                    <ArrowRight className="size-4 transition-transform duration-300 group-hover/cta:translate-x-1" />
                  </button>
                </Link>
              </motion.div>
            </div>
          </motion.div>

          {/* ════════════════════════════════════════════
              右侧列 — 三张功能卡片
              ════════════════════════════════════════════ */}
          <div className="col-span-1 flex flex-col gap-5 h-full relative">
            {/* ─── 2 号位 · Prompt 库 ─── */}
            <motion.div variants={itemVariants} className="flex-1 basis-1/2">
              <MovingBorder
                colors={CARD_COLORS.prompt}
                duration={6}
                radius={18}
                borderWidth={1.5}
                gradientWidth={80}
                outerClassName="h-full"
                className="h-full bg-white/80 backdrop-blur-md"
              >
                <div className="flex flex-col justify-between h-full p-5">
                  <div>
                    <div className="flex items-center gap-2 mb-3">
                      <div className="p-2 rounded-xl bg-rose-50">
                        <Sparkles className="size-4 text-rose-400" />
                      </div>
                      <span className="text-sm font-medium text-gray-700">
                        Prompt 库
                      </span>
                    </div>
                    <p className="text-xs text-gray-500 leading-relaxed mb-4">
                      精选 AI 对话模板，覆盖需求分析、用户故事、PRD
                      生成等场景，一键复用。
                    </p>
                  </div>

                  {/* 标签预览 */}
                  <div className="flex flex-wrap gap-1.5">
                    {["需求分析", "用户故事", "PRD生成", "竞品分析"].map(
                      (tag) => (
                        <span
                          key={tag}
                          className="px-2.5 py-0.5 text-[10px] rounded-full bg-rose-50/80 text-rose-400/80 border border-rose-200/50"
                        >
                          {tag}
                        </span>
                      )
                    )}
                  </div>

                  <div className="mt-3">
                    <span className="text-[11px] text-gray-400 hover:text-gray-700 transition-colors duration-200 cursor-pointer tracking-wider">
                      探索模板市场 →
                    </span>
                  </div>
                </div>
              </MovingBorder>
            </motion.div>

            {/* ─── 3 号位 + 4 号位 · 闪念速记 & 文档中心 ─── */}
            <div className="flex-1 basis-1/2 grid grid-cols-2 gap-5 min-h-0">
              {/* 3 号位 · 闪念速记 */}
              <motion.div variants={itemVariants} className="min-h-0">
                <MovingBorder
                  colors={CARD_COLORS.notes}
                  duration={5.5}
                  radius={18}
                  borderWidth={1.5}
                  gradientWidth={70}
                  outerClassName="h-full"
                  className="h-full bg-white/80 backdrop-blur-md"
                >
                  <div className="flex flex-col justify-between h-full p-4">
                    <div>
                      <div className="flex items-center gap-2 mb-2">
                        <div className="p-1.5 rounded-xl bg-emerald-50">
                          <Pen className="size-3.5 text-emerald-400" />
                        </div>
                        <span className="text-xs font-medium text-gray-700">
                          闪念速记
                        </span>
                      </div>
                      <p className="text-[10px] text-gray-500 leading-relaxed">
                        随时捕获灵感碎片，AI 自动整理归类
                      </p>
                    </div>

                    {/* 模拟输入 */}
                    <div className="mt-2 p-2 rounded-xl bg-gray-50 border border-gray-100/80">
                      <div className="flex items-center gap-1.5 text-[10px] text-gray-400">
                        <Pen className="size-2.5" />
                        <span className="flex-1">记录一闪而过的想法...</span>
                        <span className="text-emerald-400/60">· · ·</span>
                      </div>
                    </div>

                    <div className="mt-2">
                      <span className="text-[11px] text-gray-400 hover:text-gray-700 transition-colors duration-200 cursor-pointer tracking-wider">
                        查看历史灵感碎片 →
                      </span>
                    </div>
                  </div>
                </MovingBorder>
              </motion.div>

              {/* 4 号位 · 文档中心 */}
              <motion.div variants={itemVariants} className="min-h-0">
                <MovingBorder
                  colors={CARD_COLORS.docs}
                  duration={6.5}
                  radius={18}
                  borderWidth={1.5}
                  gradientWidth={70}
                  outerClassName="h-full"
                  className="h-full bg-white/80 backdrop-blur-md"
                >
                  <div className="flex flex-col justify-between h-full p-4">
                    <div>
                      <div className="flex items-center gap-2 mb-2">
                        <div className="p-1.5 rounded-xl bg-amber-50">
                          <FileText className="size-3.5 text-amber-400" />
                        </div>
                        <span className="text-xs font-medium text-gray-700">
                          文档中心
                        </span>
                      </div>
                      <p className="text-[10px] text-gray-500 leading-relaxed">
                        PRD、技术方案、会议纪要统一管理
                      </p>
                    </div>

                    {/* 文档列表预览 */}
                    <div className="mt-2 space-y-1">
                      {[
                        { name: "需求规格 v2.3", icon: FileText },
                        { name: "技术架构设计", icon: Code },
                        { name: "Sprint 评审", icon: FileText },
                      ].map((doc) => (
                        <div
                          key={doc.name}
                          className="flex items-center gap-1.5 px-1.5 py-1 rounded-lg hover:bg-gray-50 transition-colors cursor-pointer"
                        >
                          <doc.icon className="size-2.5 text-amber-400/60" />
                          <span className="text-[10px] text-gray-500 truncate">
                            {doc.name}
                          </span>
                        </div>
                      ))}
                    </div>

                    <div className="mt-2">
                      <span className="text-[11px] text-gray-400 hover:text-gray-700 transition-colors duration-200 cursor-pointer tracking-wider">
                        前往文档中心控制台 →
                      </span>
                    </div>
                  </div>
                </MovingBorder>
              </motion.div>
            </div>

          </div>
        </motion.div>
      </div>

      {/* ── 金句页脚 ── */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.2, ease: "easeOut", delay: 1.5 }}
        className="fixed bottom-6 right-8 z-30 text-right pointer-events-none"
      >
        <div className="relative inline-block">
          <div className="absolute -inset-6 rounded-full bg-gradient-to-r from-pink-200/10 to-amber-100/5 blur-xl" />
          <p className="relative font-serif text-xs tracking-wider text-gray-400/80 leading-relaxed">
            From chaos to order, every idea deserves a soft landing.
            <br />
            / 从混乱到有序，让每一个灵感温柔着陆。
          </p>
        </div>
      </motion.div>
    </div>
  );
}
