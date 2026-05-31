import LogoFacebook from "@gravity-ui/icons/LogoFacebook";
import LogoLinkedin from "@gravity-ui/icons/LogoLinkedin";
import Image from "next/image";
import Link from "next/link";

const LogoIcon = () => (
  <svg viewBox="0 0 32 32" fill="none" className="w-8 h-8">
    <rect width="32" height="32" rx="8" fill="#7C3AED" />
    <polygon points="10,8 10,24 24,16" fill="white" />
  </svg>
);

// No LogoPinterest in @gravity-ui/icons — using raw SVG
const PinterestIcon = () => (
  <svg viewBox="0 0 16 16" fill="currentColor" width={16} height={16}>
    <path d="M8 1a7 7 0 0 0-2.548 13.522c-.01-.57-.001-1.257.142-1.878l1.046-4.43s-.267-.534-.267-1.323c0-1.24.72-2.169 1.615-2.169.762 0 1.13.572 1.13 1.258 0 .766-.488 1.912-.74 2.975-.21.888.446 1.613 1.322 1.613 1.587 0 2.807-1.673 2.807-4.09 0-2.138-1.536-3.633-3.729-3.633-2.54 0-4.031 1.905-4.031 3.876 0 .767.295 1.59.664 2.038a.27.27 0 0 1 .062.257l-.247 1.012c-.04.163-.13.198-.3.12-1.115-.52-1.813-2.15-1.813-3.463 0-2.817 2.047-5.404 5.903-5.404 3.099 0 5.508 2.208 5.508 5.16 0 3.077-1.941 5.553-4.635 5.553-.906 0-1.757-.47-2.048-1.025l-.556 2.123c-.202.776-.745 1.748-1.11 2.34A7 7 0 1 0 8 1" />
  </svg>
);

export default function Footer() {
  return (
    <footer className="bg-[#0d0d1a] text-white w-full">
      <div className="max-w-7xl mx-auto px-6 py-14">
        {/* Top Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-2">
              <Link
                href="/"
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "10px",
                  textDecoration: "none",
                  flexShrink: 0,
                }}
              >
                <div>
                  <Image src="/assets/logo.png" width={100} height={100} alt="HireLoop" />
                </div>
              </Link>
            </div>
            <p className="text-sm text-gray-400 leading-relaxed max-w-[200px]">
              The AI-native career platform. Built for people who take their work seriously.
            </p>
          </div>

          {/* Product */}
          <div>
            <h4 className="text-[#7C6FFF] text-sm font-semibold mb-4 tracking-wide">Product</h4>
            <ul className="space-y-3 text-sm text-gray-300">
              {["Job discovery", "Worker AI", "Companies", "Salary data"].map((item) => (
                <li key={item}>
                  <Link href="#" className="hover:text-white transition-colors duration-200">
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Navigations */}
          <div>
            <h4 className="text-[#7C6FFF] text-sm font-semibold mb-4 tracking-wide">Navigations</h4>
            <ul className="space-y-3 text-sm text-gray-300">
              {["Help center", "Career library", "Contact"].map((item) => (
                <li key={item}>
                  <Link href="#" className="hover:text-white transition-colors duration-200">
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="text-[#7C6FFF] text-sm font-semibold mb-4 tracking-wide">Resources</h4>
            <ul className="space-y-3 text-sm text-gray-300">
              {["Brand Guideline", "Newsroom"].map((item) => (
                <li key={item}>
                  <Link href="#" className="hover:text-white transition-colors duration-200">
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-white/10 mb-6" />

        {/* Bottom Section */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          {/* Social Icons */}
          <div className="flex items-center gap-2">
            {[
              { icon: <LogoFacebook width={15} height={15} />, label: "Facebook" },
              { icon: <PinterestIcon />, label: "Pinterest" },
              { icon: <LogoLinkedin width={15} height={15} />, label: "LinkedIn" },
            ].map(({ icon, label }) => (
              <Link
                key={label}
                href="#"
                aria-label={label}
                className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-gray-300 hover:bg-[#7C3AED] hover:text-white transition-all duration-200"
              >
                {icon}
              </Link>
            ))}
          </div>

          {/* Copyright & Links */}
          <div className="flex flex-col sm:flex-row items-center gap-4 text-xs text-gray-400">
            <span>Copyright 2026 — Hireloop</span>
            <div className="flex gap-4">
              <Link href="#" className="hover:text-white transition-colors duration-200">
                Terms & Policy
              </Link>
              <Link href="#" className="hover:text-white transition-colors duration-200">
                Privacy Guideline
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}