import Magnifier from "@gravity-ui/icons/Magnifier";
import GeoPin from "@gravity-ui/icons/GeoPin";
import ArrowsRotateRight from "@gravity-ui/icons/ArrowsRotateRight";
import Briefcase from "@gravity-ui/icons/Briefcase";
import MagnifierPlus from "@gravity-ui/icons/MagnifierPlus";
import Star from "@gravity-ui/icons/Star";
import Image from "next/image";

const stats = [
  { icon: <ArrowsRotateRight width={22} height={22} />, value: "50K",  label: "Active Jobs" },
  { icon: <Briefcase        width={22} height={22} />, value: "12K",  label: "Companies" },
  { icon: <MagnifierPlus    width={22} height={22} />, value: "2M",   label: "Job Seekers" },
  { icon: <Star             width={22} height={22} />, value: "97%",  label: "Satisfaction Rate" },
];

const trending = ["Product Designer", "AI Engineering", "DevOps Engineer"];

export default function Banner() {
  return (
    <section className="relative w-full bg-black overflow-hidden">

      {/* ── Globe image ─────────────────────────────────────────────────────
          The image is portrait. We want:
          • The purple top glow to sit behind the navbar (top of page)
          • The globe to appear roughly centred vertically in the lower half
          We make the image fill full width and let its natural height drive
          the section height, so nothing is cropped.
      ──────────────────────────────────────────────────────────────────── */}
      <img
        src="/assets/globe.png"
        alt=""
        aria-hidden="true"
        className="absolute inset-0 w-full h-full object-cover object-top select-none pointer-events-none"
      />

      {/* Soft bottom vignette so stats cards don't clash with globe glow */}
      <div
        aria-hidden="true"
        className="absolute bottom-0 inset-x-0 h-40 bg-linear-to-t from-black/80 to-transparent pointer-events-none"
      />

      {/* ── All content ─────────────────────────────────────────────────── */}
      <div className="relative z-10 flex flex-col min-h-screen">

        {/* Spacer for transparent navbar (~72px) */}
        <div className="h-18 shrink-0" />

        {/* ── Hero text block ── */}
        <div className="flex flex-col items-center text-center px-4 pt-10 pb-0">

          {/* Badge */}
          <div className="inline-flex items-center gap-2 border border-white/20 bg-black/30 backdrop-blur-sm rounded-full px-4 py-1.5 mb-7">
            <span className="text-base leading-none">🔥</span>
            <span className="text-[11px] font-bold tracking-[0.18em] uppercase text-white/90">
              <span className="text-orange-400">50,000+</span> New Jobs This Month
            </span>
          </div>

          {/* Headline */}
          <h1 className="text-[2.6rem] sm:text-5xl md:text-6xl font-extrabold text-white leading-[1.1] max-w-2xl mb-5">
            Find Your Dream Job Today
          </h1>

          {/* Sub */}
          <p className="text-sm sm:text-[15px] text-gray-400 max-w-95 leading-relaxed mb-8">
            HireLoop connects top talent with world-class companies. Browse thousands of curated opportunities and land your next role — faster.
          </p>

          {/* Search bar */}
          <div className="flex items-center w-full max-w-135 bg-[#1a1a2a]/80 border border-white/15 backdrop-blur rounded-xl overflow-hidden shadow-lg">
            {/* Job field */}
            <div className="flex items-center gap-2 flex-1 px-4 py-3 min-w-0">
              <Magnifier width={15} height={15} className="text-gray-500 shrink-0" />
              <input
                type="text"
                placeholder="Job title, skill or company"
                className="bg-transparent text-sm text-white placeholder-gray-500 outline-none w-full truncate"
              />
            </div>

            {/* Divider */}
            <div className="w-px h-7 bg-white/15 shrink-0" />

            {/* Location field */}
            <div className="flex items-center gap-2 flex-1 px-4 py-3 min-w-0">
              <GeoPin width={15} height={15} className="text-gray-500 shrink-0" />
              <input
                type="text"
                placeholder="Location or Remote"
                className="bg-transparent text-sm text-white placeholder-gray-500 outline-none w-full truncate"
              />
            </div>

            {/* Search button */}
            <button className="m-1.5 bg-[#7C3AED] hover:bg-[#6d28d9] active:scale-95 transition-all rounded-lg p-2.5 shrink-0">
              <Magnifier width={18} height={18} className="text-white" />
            </button>
          </div>

          {/* Trending tags */}
          <div className="flex flex-wrap items-center justify-center gap-2 mt-3.5 text-xs">
            <span className="text-gray-500">Trending Position</span>
            {trending.map((tag) => (
              <button
                key={tag}
                className="px-3 py-1 rounded-full border border-white/20 text-gray-300 hover:bg-white/10 transition-colors text-[11px]"
              >
                {tag}
              </button>
            ))}
          </div>
        </div>

        {/* Spacer — pushes globe text to roughly 2/3 down */}
        <div className="flex-1" />

        {/* "Assisting over…" — floats above the globe */}
        <p className="relative z-10 text-center text-[15px] sm:text-base text-white/80 leading-snug mb-6 px-4">
          Assisting over{" "}
          <span className="font-bold text-white">15,000 job seekers</span>{" "}
          find their dream positions.
        </p>

        {/* ── Stats strip ─────────────────────────────────────────────────── */}
        <div className="relative z-10 grid grid-cols-2 md:grid-cols-4">
          {stats.map(({ icon, value, label }, i) => (
            <div
              key={label}
              className={[
                "flex flex-col gap-2 px-7 py-6 bg-black/60 backdrop-blur-sm",
                "border-t border-white/10",
                i !== 0 ? "border-l border-white/10" : "",
              ].join(" ")}
            >
              <span className="text-gray-400">{icon}</span>
              <span className="text-3xl font-extrabold text-white tracking-tight">{value}</span>
              <span className="text-xs text-gray-500">{label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}