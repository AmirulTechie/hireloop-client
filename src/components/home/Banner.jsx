"use client";
import Magnifier from "@gravity-ui/icons/Magnifier";
import GeoPin from "@gravity-ui/icons/GeoPin";
import ArrowsRotateRight from "@gravity-ui/icons/ArrowsRotateRight";
import Briefcase from "@gravity-ui/icons/Briefcase";
import MagnifierPlus from "@gravity-ui/icons/MagnifierPlus";
import Star from "@gravity-ui/icons/Star";
import { motion } from "motion/react";

const stats = [
  { icon: <ArrowsRotateRight width={22} height={22} />, value: "50K",  label: "Active Jobs" },
  { icon: <Briefcase         width={22} height={22} />, value: "12K",  label: "Companies" },
  { icon: <MagnifierPlus     width={22} height={22} />, value: "2M",   label: "Job Seekers" },
  { icon: <Star              width={22} height={22} />, value: "97%",  label: "Satisfaction Rate" },
];

const trending = ["Product Designer", "AI Engineering", "DevOps Engineer"];

// Shared easing
const ease = [0.22, 1, 0.36, 1];

// Fade + slide up — reused everywhere
const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 28 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, ease, delay },
});

export default function Banner() {
  return (
    <section className="relative w-full bg-black overflow-hidden">

      {/* Globe — scale in from slightly larger */}
      <motion.img
        src="/assets/globe.png"
        alt=""
        aria-hidden="true"
        className="absolute inset-0 w-full h-full object-cover object-top select-none pointer-events-none"
        initial={{ opacity: 0, scale: 1.06 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.6, ease }}
      />

      {/* Bottom vignette */}
      <div
        aria-hidden="true"
        className="absolute bottom-0 inset-x-0 h-40 bg-linear-to-t from-black/80 to-transparent pointer-events-none"
      />

      <div className="relative z-10 flex flex-col min-h-screen">

        {/* Navbar spacer */}
        <div className="h-18 shrink-0" />

        {/* Hero text block */}
        <div className="flex flex-col items-center text-center px-4 pt-10 pb-0">

          {/* Badge — bounces in */}
          <motion.div
            className="inline-flex items-center gap-2 border border-white/20 bg-black/30 backdrop-blur-sm rounded-full px-4 py-1.5 mb-7"
            initial={{ opacity: 0, scale: 0.8, y: -10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.34, 1.56, 0.64, 1], delay: 0.1 }}
          >
            <span className="text-base leading-none">🔥</span>
            <span className="text-[11px] font-bold tracking-[0.18em] uppercase text-white/90">
              <span className="text-orange-400">50,000+</span> New Jobs This Month
            </span>
          </motion.div>

          {/* Headline — words stagger in */}
          <motion.h1
            className="text-[2.6rem] sm:text-5xl md:text-6xl font-extrabold text-white leading-[1.1] max-w-4xl mb-5"
            initial={{ opacity: 0, y: 36 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, ease, delay: 0.22 }}
          >
            Find Your Dream Job Today
          </motion.h1>

          {/* Subheading */}
          <motion.p
            className="text-sm sm:text-[15px] text-gray-400 max-w-150 leading-relaxed mb-8"
            {...fadeUp(0.36)}
          >
            HireLoop connects top talent with world-class companies. Browse thousands of curated opportunities and land your next role — faster.
          </motion.p>

          {/* Search bar — slides up + glows in */}
          <motion.div
            className="flex items-center w-full max-w-135 bg-[#1a1a2a]/80 border border-white/15 backdrop-blur rounded-xl overflow-hidden shadow-lg"
            initial={{ opacity: 0, y: 24, boxShadow: "0 0 0px rgba(124,58,237,0)" }}
            animate={{ opacity: 1, y: 0, boxShadow: "0 0 40px rgba(124,58,237,0.15)" }}
            transition={{ duration: 0.7, ease, delay: 0.48 }}
          >
            <div className="flex items-center gap-2 flex-1 px-4 py-3 min-w-0">
              <Magnifier width={15} height={15} className="text-gray-500 shrink-0" />
              <input
                type="text"
                placeholder="Job title, skill or company"
                className="bg-transparent text-sm text-white placeholder-gray-500 outline-none w-full truncate"
              />
            </div>
            <div className="w-px h-7 bg-white/15 shrink-0" />
            <div className="flex items-center gap-2 flex-1 px-4 py-3 min-w-0">
              <GeoPin width={15} height={15} className="text-gray-500 shrink-0" />
              <input
                type="text"
                placeholder="Location or Remote"
                className="bg-transparent text-sm text-white placeholder-gray-500 outline-none w-full truncate"
              />
            </div>
            <motion.button
              className="m-1.5 bg-[#7C3AED] hover:bg-[#6d28d9] rounded-lg p-2.5 shrink-0"
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.93 }}
              transition={{ type: "spring", stiffness: 400, damping: 20 }}
            >
              <Magnifier width={18} height={18} className="text-white" />
            </motion.button>
          </motion.div>

          {/* Trending tags — stagger each pill */}
          <motion.div
            className="flex flex-wrap items-center justify-center gap-2 mt-3.5 text-xs"
            initial="hidden"
            animate="visible"
            variants={{
              hidden: {},
              visible: { transition: { staggerChildren: 0.08, delayChildren: 0.62 } },
            }}
          >
            <motion.span
              className="text-gray-500"
              variants={{ hidden: { opacity: 0 }, visible: { opacity: 1 } }}
            >
              Trending Position
            </motion.span>
            {trending.map((tag) => (
              <motion.button
                key={tag}
                className="px-3 py-1 rounded-full border border-white/20 text-gray-300 hover:bg-white/10 transition-colors text-[11px]"
                variants={{
                  hidden: { opacity: 0, scale: 0.85, y: 6 },
                  visible: { opacity: 1, scale: 1, y: 0, transition: { duration: 0.4, ease } },
                }}
                whileHover={{ scale: 1.06, borderColor: "rgba(255,255,255,0.4)" }}
                whileTap={{ scale: 0.96 }}
              >
                {tag}
              </motion.button>
            ))}
          </motion.div>
        </div>

        <div className="flex-1" />

        {/* Assisting text — fades in late */}
        <motion.p
          className="relative z-10 text-center text-[15px] sm:text-base text-white/80 leading-snug mb-6 px-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, ease, delay: 0.9 }}
        >
          Assisting over{" "}
          <span className="font-bold text-white">15,000 job seekers</span>{" "}
          find their dream positions.
        </motion.p>

        {/* Stats strip — each card slides up with stagger */}
        <motion.div
          className="relative z-10 grid grid-cols-2 md:grid-cols-4"
          initial="hidden"
          animate="visible"
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: 0.1, delayChildren: 1.05 } },
          }}
        >
          {stats.map(({ icon, value, label }, i) => (
            <motion.div
              key={label}
              className={[
                "flex flex-col gap-2 px-7 py-6 bg-black/60 backdrop-blur-sm",
                "border-t border-white/10",
                i !== 0 ? "border-l border-white/10" : "",
              ].join(" ")}
              variants={{
                hidden: { opacity: 0, y: 30 },
                visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease } },
              }}
              whileHover={{
                backgroundColor: "rgba(124,58,237,0.08)",
                transition: { duration: 0.2 },
              }}
            >
              <motion.span
                className="text-gray-400"
                initial={{ rotate: -15, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                transition={{ duration: 0.5, ease, delay: 1.1 + i * 0.1 }}
              >
                {icon}
              </motion.span>
              <span className="text-3xl font-extrabold text-white tracking-tight">{value}</span>
              <span className="text-xs text-gray-500">{label}</span>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}