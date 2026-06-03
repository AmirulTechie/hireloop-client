"use client";

import { useRef, useState } from "react";
import {
  motion,
  useInView,
  useMotionValue,
  useSpring,
  useTransform,
  AnimatePresence,
} from "motion/react";
import { Crown, BarChart2, Zap, Plus, ArrowRight } from "lucide-react";

const plans = [
  {
    icon: Crown,
    name: "Starter",
    price: { monthly: 0, yearly: 0 },
    highlight: false,
    features: [
      "Daily AI match brief (top 5)",
      "Verified salary bands",
      "Company insight dashboards",
      "1-click apply, unlimited",
    ],
  },
  {
    icon: BarChart2,
    name: "Growth",
    price: { monthly: 17, yearly: 12 },
    highlight: true,
    features: [
      "Daily AI match brief (top 5)",
      "Verified salary bands",
      "Company insight dashboards",
      "1-click apply, unlimited",
    ],
  },
  {
    icon: Zap,
    name: "Premium",
    price: { monthly: 99, yearly: 79 },
    highlight: false,
    features: [
      "Everything in Pro",
      "Multi-profile career portfolios",
      "Shared talent rooms",
      "Recruiter view (read-only)",
    ],
  },
];

/* ── 3-D tilt card ───────────────────────────────────────────────── */
function PricingCard({ plan, index, billing }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [5, -5]), { stiffness: 260, damping: 28 });
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-5, 5]), { stiffness: 260, damping: 28 });

  function onMove(e) {
    const r = e.currentTarget.getBoundingClientRect();
    x.set((e.clientX - r.left) / r.width - 0.5);
    y.set((e.clientY - r.top) / r.height - 0.5);
  }
  function onLeave() { x.set(0); y.set(0); }

  const price = plan.price[billing];
  const Icon = plan.icon;

  return (
    <motion.div
      ref={ref}
      style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
      initial={{ opacity: 0, y: 50, scale: 0.93 }}
      animate={inView ? { opacity: 1, y: 0, scale: 1 } : {}}
      transition={{ duration: 0.6, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      className={`relative flex flex-col rounded-2xl p-6 border cursor-default overflow-hidden
        ${plan.highlight
          ? "bg-[#141414] border-violet-500/50"
          : "bg-[#0f0f0f] border-white/8"
        }`}
    >
      {/* Glow for highlighted */}
      {plan.highlight && (
        <div className="pointer-events-none absolute inset-0 rounded-2xl"
          style={{ background: "radial-gradient(ellipse 80% 40% at 50% 0%, rgba(139,92,246,0.13), transparent 70%)" }} />
      )}

      {/* Header row */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-2.5">
          <div className={`w-8 h-8 flex items-center justify-center rounded-lg
            ${plan.highlight ? "bg-violet-600/20" : "bg-white/5"}`}>
            <Icon size={16} strokeWidth={1.8}
              className={plan.highlight ? "text-violet-400" : "text-gray-400"} />
          </div>
          <span className="text-white font-semibold text-[15px] tracking-tight">{plan.name}</span>
        </div>

        {/* Price */}
        <div className="flex items-baseline gap-0.5">
          <AnimatePresence mode="wait">
            <motion.span
              key={price}
              className="text-white font-bold text-2xl"
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              transition={{ duration: 0.2 }}
            >
              ${price}
            </motion.span>
          </AnimatePresence>
          <span className="text-gray-500 text-[11px] ml-0.5">/month</span>
        </div>
      </div>

      {/* Divider */}
      <div className="h-px bg-white/6 mb-5" />

      {/* Features */}
      <p className="text-gray-400 text-[12px] font-medium mb-3 uppercase tracking-widest">
        Start building your insights hub:
      </p>
      <ul className="space-y-2.5 flex-1 mb-8">
        {plan.features.map((f) => (
          <motion.li
            key={f}
            className="flex items-center gap-2.5 text-[13px] text-gray-300"
            initial={{ opacity: 0, x: -10 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.4, delay: index * 0.1 + 0.3 }}
          >
            <span className={`shrink-0 w-4 h-4 flex items-center justify-center rounded-full border
              ${plan.highlight ? "border-violet-500/50 text-violet-400" : "border-white/15 text-gray-400"}`}>
              <Plus size={9} strokeWidth={2.5} />
            </span>
            {f}
          </motion.li>
        ))}
      </ul>

      {/* CTA button */}
      <motion.button
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.97 }}
        className={`group w-full flex items-center justify-between px-5 py-3.5 rounded-xl
          text-[13px] font-semibold transition-colors duration-200
          ${plan.highlight
            ? "bg-white text-black hover:bg-gray-100"
            : "bg-white/6 text-white border border-white/10 hover:bg-white/10"
          }`}
      >
        Choose This Plan
        <motion.span
          className="flex items-center"
          initial={{ x: 0 }}
          whileHover={{ x: 3 }}
          transition={{ duration: 0.2 }}
        >
          <ArrowRight size={15} strokeWidth={2} />
        </motion.span>
      </motion.button>
    </motion.div>
  );
}

/* ── Diamond (reused label ornament) ────────────────────────────── */
function Diamond({ delay = 0 }) {
  return (
    <motion.span
      className="w-2 h-2 rounded-sm bg-violet-500 inline-block"
      style={{ rotate: 45 }}
      animate={{ scale: [1, 1.4, 1], opacity: [0.7, 1, 0.7] }}
      transition={{ duration: 2, repeat: Infinity, delay, ease: "easeInOut" }}
    />
  );
}

/* ── Section ─────────────────────────────────────────────────────── */
export default function PricingSection() {
  const [billing, setBilling] = useState("monthly");
  const headerRef = useRef(null);
  const headerInView = useInView(headerRef, { once: true, margin: "-40px" });

  return (
    <section className="w-full bg-[#0a0a0a] py-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
      <div className="max-w-5xl mx-auto">

        {/* Label */}
        <motion.div
          ref={headerRef}
          className="flex items-center justify-center gap-2 mb-5"
          initial={{ opacity: 0, y: -16 }}
          animate={headerInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, ease: "easeOut" }}
        >
          <Diamond delay={0} />
          <span className="text-violet-400 text-xs font-semibold uppercase tracking-[0.2em]">Pricing</span>
          <Diamond delay={1} />
        </motion.div>

        {/* Heading */}
        <div className="text-center mb-10 overflow-hidden">
          {["Pay for the leverage,", "not the listings"].map((line, i) => (
            <div key={i} className="overflow-hidden">
              <motion.h2
                className="text-white font-bold text-4xl sm:text-5xl leading-tight tracking-tight"
                initial={{ y: "110%" }}
                animate={headerInView ? { y: "0%" } : {}}
                transition={{ duration: 0.65, delay: 0.12 + i * 0.11, ease: [0.22, 1, 0.36, 1] }}
              >
                {line}
              </motion.h2>
            </div>
          ))}
        </div>

        {/* Toggle */}
        <motion.div
          className="flex justify-center mb-12"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={headerInView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.45, delay: 0.35, ease: "easeOut" }}
        >
          <div className="relative flex items-center gap-1 bg-[#1a1a1a] border border-white/10 rounded-full p-1">
            {["monthly", "yearly"].map((b) => (
              <button
                key={b}
                onClick={() => setBilling(b)}
                className={`relative px-4 py-1.5 rounded-full text-[13px] font-semibold capitalize z-10 transition-colors duration-200
                  ${billing === b ? "text-black" : "text-gray-400 hover:text-white"}`}
              >
                {billing === b && (
                  <motion.span
                    layoutId="pill"
                    className="absolute inset-0 rounded-full bg-white"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
                <span className="relative z-10 flex items-center gap-1.5">
                  {b}
                  {b === "yearly" && (
                    <span className="bg-violet-600 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full">25%</span>
                  )}
                </span>
              </button>
            ))}
          </div>
        </motion.div>

        {/* Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4" style={{ perspective: "1200px" }}>
          {plans.map((plan, i) => (
            <PricingCard key={plan.name} plan={plan} index={i} billing={billing} />
          ))}
        </div>

      </div>
    </section>
  );
}