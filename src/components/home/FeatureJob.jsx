"use client";

import { useRef } from "react";
import {
  motion,
  useInView,
  useMotionValue,
  useSpring,
  useTransform,
} from "motion/react";
import {
  Search,
  BarChart2,
  Building2,
  Bookmark,
  Zap,
  FileText,
  Target,
  TrendingUp,
} from "lucide-react";

const features = [
  {
    icon: Search,
    title: "Smart Search",
    description: "Find your ideal job with advanced filters.",
  },
  {
    icon: BarChart2,
    title: "Salary Insights",
    description: "Get real salary data to negotiate confidently.",
  },
  {
    icon: Building2,
    title: "Top Companies",
    description: "Apply to vetted companies that are hiring.",
  },
  {
    icon: Bookmark,
    title: "Saved Jobs",
    description: "Manage apps & favorites on your dashboard.",
  },
  {
    icon: Zap,
    title: "One-Click Apply",
    description: "Simplify your job applications for an easier process!",
  },
  {
    icon: FileText,
    title: "Resume Builder",
    description: "Create professional resumes with modern templates.",
  },
  {
    icon: Target,
    title: "Skill-Based Matching",
    description: "Discover jobs that match your skills and experience.",
  },
  {
    icon: TrendingUp,
    title: "Career Growth Resources",
    description: "Boost your career with quick interview tips.",
  },
];

/* ── Tilt-on-hover card ─────────────────────────────────────────── */
function FeatureCard({ icon: Icon, title, description, index }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  // Smooth spring values for tilt
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [6, -6]), {
    stiffness: 300,
    damping: 30,
  });
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-6, 6]), {
    stiffness: 300,
    damping: 30,
  });

  function handleMouseMove(e) {
    const rect = e.currentTarget.getBoundingClientRect();
    x.set((e.clientX - rect.left) / rect.width - 0.5);
    y.set((e.clientY - rect.top) / rect.height - 0.5);
  }
  function handleMouseLeave() {
    x.set(0);
    y.set(0);
  }

  const row = Math.floor(index / 4);
  const col = index % 4;

  return (
    <motion.div
      ref={ref}
      style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
      initial={{ opacity: 0, y: 40, scale: 0.94 }}
      animate={inView ? { opacity: 1, y: 0, scale: 1 } : {}}
      transition={{
        duration: 0.55,
        delay: row * 0.1 + col * 0.07,
        ease: [0.22, 1, 0.36, 1],
      }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      whileHover={{ borderColor: "rgba(139,92,246,0.35)" }}
      className="group relative flex items-start gap-4 p-5 rounded-2xl
                 bg-[#111111] border border-white/5
                 cursor-default overflow-hidden"
    >
      {/* Violet glow blob that follows tilt */}
      <motion.div
        className="pointer-events-none absolute -inset-px rounded-2xl opacity-0
                   group-hover:opacity-100 transition-opacity duration-500"
        style={{
          background:
            "radial-gradient(180px circle at 50% 0%, rgba(139,92,246,0.12), transparent 70%)",
        }}
      />

      {/* Icon box */}
      <motion.div
        className="shrink-0 w-11 h-11 flex items-center justify-center rounded-xl
                   bg-[#1a1a1a] border border-white/8"
        whileHover={{ scale: 1.12, rotate: [0, -8, 8, 0] }}
        transition={{ rotate: { duration: 0.4, ease: "easeInOut" } }}
      >
        <motion.div
          initial={{ color: "#9ca3af" }}
          whileHover={{ color: "#a78bfa" }}
          transition={{ duration: 0.2 }}
        >
          <Icon size={20} strokeWidth={1.5} />
        </motion.div>
      </motion.div>

      {/* Text */}
      <div className="min-w-0 relative z-10">
        <h3 className="text-white text-[15px] font-semibold leading-snug mb-1 tracking-tight">
          {title}
        </h3>
        <p className="text-gray-500 text-[13px] leading-relaxed">
          {description}
        </p>
      </div>
    </motion.div>
  );
}

/* ── Animated label diamonds ────────────────────────────────────── */
function Diamond({ delay }) {
  return (
    <motion.span
      className="w-2 h-2 rounded-sm bg-violet-500 inline-block"
      style={{ rotate: 45 }}
      animate={{ scale: [1, 1.4, 1], opacity: [0.7, 1, 0.7] }}
      transition={{ duration: 2, repeat: Infinity, delay, ease: "easeInOut" }}
    />
  );
}

/* ── Section ────────────────────────────────────────────────────── */
export default function FeaturesSection() {
  const headerRef = useRef(null);
  const headerInView = useInView(headerRef, { once: true, margin: "-40px" });

  return (
    <section className="w-full bg-[#151516] py-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
      <div className="max-w-6xl mx-auto">

        {/* Label */}
        <motion.div
          ref={headerRef}
          className="flex items-center justify-center gap-2 mb-5"
          initial={{ opacity: 0, y: -16 }}
          animate={headerInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, ease: "easeOut" }}
        >
          <Diamond delay={0} />
          <span className="text-violet-400 text-xs font-semibold uppercase tracking-[0.2em]">
            Features Job
          </span>
          <Diamond delay={1} />
        </motion.div>

        {/* Heading — word-by-word reveal */}
        <div className="text-center mb-14 overflow-hidden">
          {["Everything you need", "to succeed"].map((line, li) => (
            <div key={li} className="overflow-hidden">
              <motion.h2
                className="text-white font-bold text-4xl sm:text-5xl leading-tight tracking-tight"
                initial={{ y: "110%" }}
                animate={headerInView ? { y: "0%" } : {}}
                transition={{
                  duration: 0.65,
                  delay: 0.15 + li * 0.12,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                {line}
              </motion.h2>
            </div>
          ))}
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3"
             style={{ perspective: "1200px" }}>
          {features.map((feature, i) => (
            <FeatureCard key={feature.title} {...feature} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}