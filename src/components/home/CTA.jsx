"use client";

import { useRef } from "react";
import { motion, useInView } from "motion/react";
import { ArrowRight } from "lucide-react";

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

export default function CTASection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <section className="relative w-full overflow-hidden bg-[#0a0a0a]">
      {/* Background image */}
      <div className="absolute inset-0 flex items-start justify-center">
        <img
          src="/assets/cta-bg.png"
          alt=""
          aria-hidden="true"
          className="w-full max-w-5xl object-cover object-top select-none pointer-events-none"
        />
        {/* bottom fade so it blends into page bg */}
        <div className="absolute inset-0 bg-linear-to-b from-transparent via-transparent to-[#0a0a0a]" />
        {/* subtle dark vignette on sides */}
        <div className="absolute inset-0 bg-linear-to-r from-[#0a0a0a]/60 via-transparent to-[#0a0a0a]/60" />
      </div>

      {/* Content */}
      <div
        ref={ref}
        className="relative z-10 flex flex-col items-center text-center px-4 sm:px-6 py-28 sm:py-36 max-w-3xl mx-auto"
      >
        {/* Heading — two-line masked reveal */}
        <div className="mb-5 overflow-hidden">
          {["Your next role is", "already looking for you"].map((line, i) => (
            <div key={i} className="overflow-hidden">
              <motion.h2
                className="text-white font-bold text-4xl sm:text-5xl lg:text-[3.4rem] leading-tight tracking-tight"
                initial={{ y: "110%" }}
                animate={inView ? { y: "0%" } : {}}
                transition={{
                  duration: 0.7,
                  delay: 0.1 + i * 0.13,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                {line}
              </motion.h2>
            </div>
          ))}
        </div>

        {/* Subtext */}
        <motion.p
          className="text-gray-400 text-[15px] sm:text-base leading-relaxed mb-10 max-w-sm"
          initial={{ opacity: 0, y: 14 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.38, ease: "easeOut" }}
        >
          Build a profile in three minutes. The matches start arriving tomorrow morning.
        </motion.p>

        {/* Buttons */}
        <motion.div
          className="flex items-center gap-3 flex-wrap justify-center"
          initial={{ opacity: 0, y: 18 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.55, delay: 0.5, ease: "easeOut" }}
        >
          {/* Primary */}
          <motion.button
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            className="group flex items-center gap-2 bg-white text-black text-[13px] font-semibold
                       px-5 py-3 rounded-xl hover:bg-gray-100 transition-colors duration-200"
          >
            Create a free account
            <motion.span
              initial={{ x: 0 }}
              whileHover={{ x: 3 }}
              transition={{ duration: 0.2 }}
            >
              <ArrowRight size={14} strokeWidth={2.2} />
            </motion.span>
          </motion.button>

          {/* Secondary */}
          <motion.button
            whileHover={{ scale: 1.04, backgroundColor: "rgba(255,255,255,0.08)" }}
            whileTap={{ scale: 0.97 }}
            className="text-white text-[13px] font-semibold px-5 py-3 rounded-xl
                       border border-white/15 bg-white/5 backdrop-blur-sm transition-colors duration-200"
          >
            View pricing
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}