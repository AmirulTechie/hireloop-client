/* eslint-disable react/no-unescaped-entities */
"use client";

import { useEffect, useRef } from "react";
import { animate, stagger } from "motion";
import { MapPin, Monitor, Building2, ArrowRight, Sparkles } from "lucide-react";

const jobs = [
  {
    logo: "S",
    company: "Stripe",
    title: "Senior Frontend Engineer",
    desc: "Shape the payment interfaces used by millions. Own the design system end-to-end.",
    location: "San Francisco",
    type: "Remote",
    salary: "$160–220k",
    isNew: true,
  },
  {
    logo: "N",
    company: "Notion",
    title: "Product Designer",
    desc: "Reimagine how knowledge workers organize their world through elegant interactions.",
    location: "New York",
    type: "Hybrid",
    salary: "$130–170k",
    isNew: false,
  },
  {
    logo: "L",
    company: "Linear",
    title: "Full-Stack Engineer",
    desc: "Build the fastest issue tracker on the planet. Performance is a feature here.",
    location: "Remote",
    type: "Remote",
    salary: "$140–190k",
    isNew: true,
  },
  {
    logo: "V",
    company: "Vercel",
    title: "Developer Advocate",
    desc: "Bridge the gap between product and community. Turn developers into evangelists.",
    location: "Berlin",
    type: "Hybrid",
    salary: "$110–150k",
    isNew: false,
  },
  {
    logo: "F",
    company: "Figma",
    title: "Motion Designer",
    desc: "Define how Figma moves. Create micro-interactions that feel surprisingly alive.",
    location: "London",
    type: "Onsite",
    salary: "$120–160k",
    isNew: false,
  },
  {
    logo: "A",
    company: "Arc",
    title: "iOS Engineer",
    desc: "Craft browser experiences that make people rethink what a browser can be.",
    location: "New York",
    type: "Hybrid",
    salary: "$150–200k",
    isNew: true,
  },
];

function JobCard({ job }) {
  const cardRef = useRef(null);

  const handleMouseMove = (e) => {
    const card = cardRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    card.style.setProperty("--mx", `${x}%`);
    card.style.setProperty("--my", `${y}%`);
  };

  const handleMouseEnter = () => {
    animate(cardRef.current, { y: -6 }, { duration: 0.3, easing: [0.16, 1, 0.3, 1] });
  };

  const handleMouseLeave = () => {
    animate(cardRef.current, { y: 0 }, { duration: 0.3, easing: [0.16, 1, 0.3, 1] });
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className="group relative bg-[#111] border border-[#1e1e1e] rounded-2xl p-6 cursor-pointer overflow-hidden
                 hover:bg-[#161616] hover:border-[#2e2e2e] hover:shadow-[0_24px_64px_rgba(0,0,0,0.55)]
                 transition-colors duration-300"
      style={{
        "--mx": "30%",
        "--my": "20%",
      }}
    >
      {/* Cursor glow */}
      <div
        className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{
          background:
            "radial-gradient(circle at var(--mx) var(--my), rgba(200,240,101,0.06) 0%, transparent 65%)",
        }}
      />

      {/* Top row */}
      <div className="flex items-start justify-between mb-4">
        <div className="w-10 h-10 rounded-xl bg-[#181818] border border-[#252525] flex items-center justify-center text-[#a78bfa] font-bold text-base font-mono">
          {job.logo}
        </div>
        {job.isNew && (
          <span className="text-[9px] font-bold tracking-widest uppercase text-[#a78bfa] bg-[rgba(200,240,101,0.1)] border border-[rgba(200,240,101,0.18)] px-2.5 py-1 rounded-full">
            New
          </span>
        )}
      </div>

      {/* Title & company */}
      <p className="text-[17px] font-bold tracking-tight text-white mb-0.5 leading-snug">
        {job.title}
      </p>
      <p className="text-xs text-[#555] mb-2.5">{job.company}</p>

      {/* Description */}
      <p className="text-[12.5px] text-[#666] leading-relaxed font-light mb-4">
        {job.desc}
      </p>

      {/* Tags */}
      <div className="flex flex-wrap gap-1.5 mb-5">
        <span className="flex items-center gap-1.5 text-[11px] text-[#666] bg-[#181818] border border-[#252525] px-3 py-1.5 rounded-full group-hover:border-[#a78bfa] group-hover:text-[#999] transition-colors">
          <MapPin size={11} />
          {job.location}
        </span>
        <span className="flex items-center gap-1.5 text-[11px] text-[#666] bg-[#181818] border border-[#252525] px-3 py-1.5 rounded-full group-hover:border-[#a78bfa] group-hover:text-[#999] transition-colors">
          {job.type === "Remote" ? <Monitor size={11} /> : <Building2 size={11} />}
          {job.type}
        </span>
      </div>

      {/* Divider */}
      <div className="h-px bg-[#1e1e1e] group-hover:bg-[#2e2e2e] transition-colors mb-4" />

      {/* Footer */}
      <div className="flex items-center justify-between">
        <span className="text-sm font-bold text-white tracking-tight">{job.salary}</span>
        <button className="flex items-center gap-1.5 text-[11.5px] font-medium text-[#888] border border-[#2e2e2e] px-3.5 py-1.5 rounded-full
                           group-hover:bg-[#a78bfa] group-hover:border-[#a78bfa] group-hover:text-[#080808] transition-all duration-200">
          Apply Now
          <ArrowRight size={12} className="transition-transform duration-200 group-hover:translate-x-0.5" />
        </button>
      </div>
    </div>
  );
}

export default function JobDiscovery() {
  const headerRef = useRef(null);
  const cardsRef = useRef([]);
  const footerRef = useRef(null);

  useEffect(() => {
    // Header
    animate(
      headerRef.current,
      { opacity: [0, 1], y: [32, 0] },
      { duration: 0.75, easing: [0.16, 1, 0.3, 1] }
    );

    // Cards staggered
    animate(
      cardsRef.current,
      { opacity: [0, 1], y: [28, 0], scale: [0.97, 1] },
      { duration: 0.55, delay: stagger(0.07, { start: 0.25 }), easing: [0.16, 1, 0.3, 1] }
    );

    // Footer
    animate(
      footerRef.current,
      { opacity: [0, 1], y: [16, 0] },
      { duration: 0.55, delay: 0.85, easing: [0.16, 1, 0.3, 1] }
    );
  }, []);

  return (
    <section className="bg-black min-h-screen px-10 py-24 max-w-5xl mx-auto">
      {/* Header */}
      <div ref={headerRef} className="text-center mb-16 opacity-0">
        <div className="inline-flex items-center gap-2 bg-[rgba(200,240,101,0.1)] border border-[rgba(200,240,101,0.18)] text-white text-[10px] font-bold tracking-[0.2em] uppercase px-4 py-1.5 rounded-full mb-6">
          <Sparkles size={11} />
          Smart Job Discovery
          <Sparkles size={11} />
        </div>
        <h1 className="text-[clamp(38px,5.5vw,62px)] font-extrabold leading-[1.06] tracking-[-0.04em] text-white">
          The roles you'd never
          <span className="block text-white">find by searching</span>
        </h1>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-3 gap-3.5 max-md:grid-cols-2 max-sm:grid-cols-1">
        {jobs.map((job, i) => (
          <div
            key={i}
            ref={(el) => (cardsRef.current[i] = el)}
            className="opacity-0"
          >
            <JobCard job={job} />
          </div>
        ))}
      </div>

      {/* Footer */}
      <div ref={footerRef} className="text-center mt-14 opacity-0">
        <button className="inline-flex items-center gap-2 border border-[#2e2e2e] text-white text-sm font-medium px-9 py-3.5 rounded-full
                           hover:bg-[#a78bfa] hover:border-[#a78bfa] hover:text-[#080808] hover:-translate-y-0.5
                           transition-all duration-200">
          View all open roles
          <ArrowRight size={14} />
        </button>
      </div>
    </section>
  );
}