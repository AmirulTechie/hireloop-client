/* eslint-disable react/no-unescaped-entities */
"use client";
import { useState } from "react";
import Link from "next/link"; 


import Envelope        from "@gravity-ui/icons/Envelope";
import Lock            from "@gravity-ui/icons/Lock";
import Eye             from "@gravity-ui/icons/Eye";
import EyeSlash        from "@gravity-ui/icons/EyeSlash";
import Person          from "@gravity-ui/icons/Person";
import ArrowChevronLeft from "@gravity-ui/icons/ArrowChevronLeft";
import House           from "@gravity-ui/icons/House";
import Image from "next/image";
import toast from "react-hot-toast";
import { Briefcase, ChevronDown } from "lucide-react";

import { useRouter } from "next/navigation";
import { authClient } from "@/lib/auth-client";

/* ── Inline Google SVG ── */
const GoogleIcon = () => (
  <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
    <path d="M17.64 9.205c0-.639-.057-1.252-.164-1.841H9v3.481h4.844a4.14 4.14 0 0 1-1.796 2.716v2.259h2.908c1.702-1.567 2.684-3.875 2.684-6.615z" fill="#4285F4"/>
    <path d="M9 18c2.43 0 4.467-.806 5.956-2.18l-2.908-2.259c-.806.54-1.837.86-3.048.86-2.344 0-4.328-1.584-5.036-3.711H.957v2.332A8.997 8.997 0 0 0 9 18z" fill="#34A853"/>
    <path d="M3.964 10.71A5.41 5.41 0 0 1 3.682 9c0-.593.102-1.17.282-1.71V4.958H.957A8.996 8.996 0 0 0 0 9c0 1.452.348 2.827.957 4.042l3.007-2.332z" fill="#FBBC05"/>
    <path d="M9 3.58c1.321 0 2.508.454 3.44 1.345l2.582-2.58C13.463.891 11.426 0 9 0A8.997 8.997 0 0 0 .957 4.958L3.964 7.29C4.672 5.163 6.656 3.58 9 3.58z" fill="#EA4335"/>
  </svg>
);

/* ── Tile grid decoration ── */
const TileGrid = () => {
  const tiles = [
    { col: 2, row: 1, opacity: 0.4,  size: "lg" },
    { col: 3, row: 1, opacity: 0.18, size: "md" },
    { col: 1, row: 2, opacity: 0.22, size: "md" },
    { col: 2, row: 2, opacity: 0.15, size: "sm" },
    { col: 3, row: 2, opacity: 0.5,  size: "lg" },
    { col: 1, row: 3, opacity: 0.35, size: "lg" },
    { col: 2, row: 3, opacity: 0.28, size: "md" },
    { col: 3, row: 3, opacity: 0.12, size: "sm" },
  ];
  return (
    <div className="grid gap-3" style={{ gridTemplateColumns: "repeat(3, auto)" }}>
      {tiles.map((t, i) => {
        const sz = t.size === "lg" ? "w-20 h-20" : t.size === "md" ? "w-16 h-16" : "w-12 h-12";
        return (
          <div
            key={i}
            className={`${sz} rounded-2xl bg-white`}
            style={{ opacity: t.opacity, gridColumn: t.col, gridRow: t.row }}
          />
        );
      })}
    </div>
  );
};

export default function RegisterPage() {
  const [showPassword, setShowPassword]   = useState(false);
  const [showConfirm,  setShowConfirm]    = useState(false);

const router = useRouter() // add this at the top of the component

const handleSubmit = async (e) => {
  e.preventDefault();

  const formData = new FormData(e.target);
  const name = formData.get("name");
  const email = formData.get("email");
  const role = formData.get("role");
  const password = formData.get("password");
  const confirmPassword = formData.get("confirmPassword");
  if (password !== confirmPassword) {
    toast.error("Passwords do not match");
    return;
  }

  const { data, error } = await authClient.signUp.email({ name, email, role, password });

  if (error) {
    toast.error(error.message || "Something went wrong. Please try again.");
    return;
  }
  toast.success("Account created successfully!");
  router.push("/");
};

  const handleGoogleSignUp = () => {
  };

  return (
    <div className="min-h-screen flex bg-[#0a0a0f]">

      {/* ══ LEFT PANEL ══════════════════════════════════════════════════════ */}
      <div
        className="hidden lg:flex flex-col justify-between w-[55%] relative overflow-hidden px-16 py-12"
        style={{
          background: "radial-gradient(ellipse at 20% 10%, #3b0764 0%, #0a0a0f 55%)",
        }}
      >
        {/* grid background */}
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage: "linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)",
            backgroundSize: "40px 40px",
          }}
        />

        {/* Logo */}
        <div className="relative z-10">
          <Image
            src='/assets/logo.png'
            alt="logo"
            width={100}
            height={100}
          />
        </div>

        {/* Tile art + quote */}
        <div className="relative z-10 flex flex-col items-start gap-8">
          <TileGrid />
          <div>
            <p className="text-white/70 text-base italic leading-relaxed">
              "Your next role is one application away."
            </p>
            <p className="text-white/30 text-xs font-semibold tracking-widest uppercase mt-2">
              — HireLoop
            </p>
          </div>
        </div>

        {/* Back to home */}
        <Link
          href="/"
          className="relative z-10 inline-flex items-center gap-1.5 text-white/40 hover:text-white/70 transition-colors text-xs"
        >
          <House width={13} height={13} />
          Back to home
        </Link>
      </div>

      {/* ══ RIGHT PANEL ═════════════════════════════════════════════════════ */}
      <div className="flex flex-col justify-between flex-1 px-8 sm:px-14 py-12 overflow-y-auto">

        {/* Mobile: logo + back */}
        <div className="flex items-center justify-between lg:hidden mb-8">
          <Image
            src='/assets/logo.png'
            alt="logo"
            width={100}
            height={100}
          />
          <Link href="/" className="inline-flex items-center gap-1 text-white/40 hover:text-white/70 text-xs transition-colors">
            <House width={13} height={13} /> Home
          </Link>
        </div>

        <div className="flex-1 flex flex-col justify-center max-w-sm mx-auto w-full">

          {/* Header */}
          <p className="text-[11px] font-bold tracking-[0.18em] uppercase text-[#7C3AED] mb-2">
            Get Started
          </p>
          <h1 className="text-3xl font-extrabold text-white mb-1">
            Create your account
          </h1>
          <p className="text-sm text-white/40 mb-8">
            Already have an account?{" "}
            <Link href="/login" className="text-[#7C6FFF] hover:text-[#a78bfa] transition-colors underline underline-offset-2">
              Sign in
            </Link>
          </p>

          {/* Google */}
          <button
            onClick={handleGoogleSignUp}
            className="w-full flex items-center justify-center gap-3 border border-white/15 bg-white/5 hover:bg-white/10 transition-colors rounded-xl py-2.5 text-sm text-white/80 hover:text-white mb-5"
          >
            <GoogleIcon />
            Continue with Google
          </button>

          {/* Divider */}
          <div className="flex items-center gap-3 mb-5">
            <div className="flex-1 h-px bg-white/10" />
            <span className="text-[11px] text-white/30 font-medium tracking-widest uppercase">or</span>
            <div className="flex-1 h-px bg-white/10" />
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">

            {/* Full name */}
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-medium text-white/60">Full Name</label>
              <div className="flex items-center gap-2 bg-white/5 border border-white/10 focus-within:border-[#7C3AED]/60 focus-within:bg-[#7C3AED]/5 rounded-xl px-4 py-2.5 transition-all">
                <Person width={15} height={15} className="text-white/30 shrink-0" />
                <input
                  type="text"
                  name="name"
                  placeholder="John Doe"
                  required
                  className="bg-transparent text-sm text-white placeholder-white/25 outline-none w-full"
                />
              </div>
            </div>

            {/* Email */}
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-medium text-white/60">Email</label>
              <div className="flex items-center gap-2 bg-white/5 border border-white/10 focus-within:border-[#7C3AED]/60 focus-within:bg-[#7C3AED]/5 rounded-xl px-4 py-2.5 transition-all">
                <Envelope width={15} height={15} className="text-white/30 shrink-0" />
                <input
                  type="email"
                  name="email"
                  placeholder="you@email.com"
                  required
                  className="bg-transparent text-sm text-white placeholder-white/25 outline-none w-full"
                />
              </div>
            </div>
            {/* Role */}
<div className="flex flex-col gap-1.5">
  <label className="text-xs font-medium text-white/60">I am a</label>
  <div className="flex items-center gap-2 bg-white/5 border border-white/10 focus-within:border-[#7C3AED]/60 focus-within:bg-[#7C3AED]/5 rounded-xl px-4 py-2.5 transition-all">
    <Briefcase width={15} height={15} className="text-white/30 shrink-0" />
    <select
      name="role"
      required
      defaultValue="seeker"
      className="bg-transparent text-sm text-white outline-none w-full appearance-none cursor-pointer [&>option]:bg-[#0a0a0f] [&>option]:text-white"
    >
      <option value="" disabled className="text-white/25">Select your role</option>
      <option value="seeker">Job Seeker</option>
      <option value="recruiter">Recruiter</option>
    </select>
    <ChevronDown width={14} height={14} className="text-white/30 shrink-0 pointer-events-none" />
  </div>
</div> 
            {/* Password */}
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-medium text-white/60">Password</label>
              <div className="flex items-center gap-2 bg-white/5 border border-white/10 focus-within:border-[#7C3AED]/60 focus-within:bg-[#7C3AED]/5 rounded-xl px-4 py-2.5 transition-all">
                <Lock width={15} height={15} className="text-white/30 shrink-0" />
                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  placeholder="••••••••"
                  required
                  className="bg-transparent text-sm text-white placeholder-white/25 outline-none w-full"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((p) => !p)}
                  className="text-white/30 hover:text-white/60 transition-colors shrink-0"
                >
                  {showPassword ? <EyeSlash width={15} height={15} /> : <Eye width={15} height={15} />}
                </button>
              </div>
            </div>

            {/* Confirm Password */}
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-medium text-white/60">Confirm Password</label>
              <div className="flex items-center gap-2 bg-white/5 border border-white/10 focus-within:border-[#7C3AED]/60 focus-within:bg-[#7C3AED]/5 rounded-xl px-4 py-2.5 transition-all">
                <Lock width={15} height={15} className="text-white/30 shrink-0" />
                <input
                  type={showConfirm ? "text" : "password"}
                  name="confirmPassword"
                  placeholder="••••••••"
                  required
                  className="bg-transparent text-sm text-white placeholder-white/25 outline-none w-full"
                />
                <button
                  type="button"
                  onClick={() => setShowConfirm((p) => !p)}
                  className="text-white/30 hover:text-white/60 transition-colors shrink-0"
                >
                  {showConfirm ? <EyeSlash width={15} height={15} /> : <Eye width={15} height={15} />}
                </button>
              </div>
            </div>

            {/* Submit */}
            <button
              type="submit"
              className="w-full bg-[#7C3AED] hover:bg-[#6d28d9] active:scale-[0.98] transition-all rounded-xl py-3 text-sm font-semibold text-white mt-1 shadow-lg shadow-[#7C3AED]/30"
            >
              Create Account
            </button>
          </form>

          {/* Terms */}
          <p className="text-[11px] text-white/25 text-center mt-5 leading-relaxed">
            By creating an account, you agree to our{" "}
            <Link href="#" className="text-white/40 hover:text-white/70 underline underline-offset-2">Terms</Link>
            {" "}and{" "}
            <Link href="#" className="text-white/40 hover:text-white/70 underline underline-offset-2">Privacy Policy</Link>.
          </p>
        </div>

        {/* Bottom back link */}
        <div className="flex justify-center mt-8">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-white/25 hover:text-white/50 transition-colors text-xs"
          >
            <ArrowChevronLeft width={13} height={13} />
            Back to home
          </Link>
        </div>
      </div>
    </div>
  );
}