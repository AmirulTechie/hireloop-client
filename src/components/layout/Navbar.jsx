"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";

const NAV_LINKS = [
  { label: "Browse Jobs", href: "/jobs" },
  { label: "Companies", href: "/companies" },
  { label: "Pricing", href: "/pricing" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [menuOpen]);

  return (
    <>
      <header
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          zIndex: 50,
          transition: "background 0.3s ease, backdrop-filter 0.3s ease, border-color 0.3s ease, box-shadow 0.3s ease",
          background: scrolled
            ? "rgba(10, 10, 15, 0.82)"
            : "transparent",
          backdropFilter: scrolled ? "blur(18px) saturate(180%)" : "none",
          WebkitBackdropFilter: scrolled ? "blur(18px) saturate(180%)" : "none",
          borderBottom: scrolled
            ? "1px solid rgba(255,255,255,0.07)"
            : "1px solid transparent",
          boxShadow: scrolled
            ? "0 4px 32px rgba(0,0,0,0.35)"
            : "none",
        }}
      >
        <nav
          style={{
            maxWidth: "1280px",
            margin: "0 auto",
            padding: "0 24px",
            height: "64px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "16px",
          }}
        >
          {/* ── Logo ── */}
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
            {/* Replace src with your logo URL */}
            <div>
              <Image src="/assets/logo.png" width={100} height={100} alt="HireLoop" />
            </div>
            
          </Link>

          {/* ── Desktop Nav Links ── */}
          <ul
            style={{
              display: "flex",
              alignItems: "center",
              gap: "4px",
              listStyle: "none",
              margin: 0,
              padding: 0,
            }}
            className="desktop-nav"
          >
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  style={{
                    display: "inline-block",
                    padding: "7px 14px",
                    borderRadius: "8px",
                    fontFamily: "'Outfit', 'DM Sans', sans-serif",
                    fontWeight: 500,
                    fontSize: "14.5px",
                    color: "rgba(255,255,255,0.78)",
                    textDecoration: "none",
                    letterSpacing: "0.01em",
                    transition: "color 0.18s, background 0.18s",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.color = "#ffffff";
                    e.currentTarget.style.background = "rgba(255,255,255,0.07)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.color = "rgba(255,255,255,0.78)";
                    e.currentTarget.style.background = "transparent";
                  }}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>

          {/* ── Desktop CTA ── */}
          <div
            style={{ display: "flex", alignItems: "center", gap: "8px" }}
            className="desktop-cta"
          >
            {/* Separator */}
            <div
              style={{
                width: "1px",
                height: "20px",
                background: "rgba(255,255,255,0.15)",
                marginRight: "4px",
              }}
            />
            <Link
              href="/login"
              style={{
                padding: "8px 18px",
                borderRadius: "9px",
                fontFamily: "'Outfit', 'DM Sans', sans-serif",
                fontWeight: 500,
                fontSize: "14.5px",
                color: "#a78bfa",
                textDecoration: "none",
                transition: "color 0.18s",
                letterSpacing: "0.01em",
              }}
              onMouseEnter={(e) => { e.currentTarget.style.color = "#c4b5fd"; }}
              onMouseLeave={(e) => { e.currentTarget.style.color = "#a78bfa"; }}
            >
              Sign In
            </Link>
            <Link
              href="/register"
              style={{
                padding: "8px 20px",
                borderRadius: "9px",
                fontFamily: "'Outfit', 'DM Sans', sans-serif",
                fontWeight: 600,
                fontSize: "14.5px",
                color: "#ffffff",
                textDecoration: "none",
                background: "linear-gradient(135deg, #9333ea 0%, #7c3aed 100%)",
                boxShadow: "0 2px 12px rgba(124,58,237,0.4)",
                transition: "box-shadow 0.18s, transform 0.18s",
                letterSpacing: "0.01em",
                display: "inline-block",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.boxShadow = "0 4px 20px rgba(124,58,237,0.6)";
                e.currentTarget.style.transform = "translateY(-1px)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.boxShadow = "0 2px 12px rgba(124,58,237,0.4)";
                e.currentTarget.style.transform = "translateY(0)";
              }}
            >
              Get Started
            </Link>
          </div>

          {/* ── Hamburger (mobile) ── */}
          <button
            onClick={() => setMenuOpen((v) => !v)}
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
            className="hamburger"
            style={{
              display: "none",
              flexDirection: "column",
              justifyContent: "center",
              alignItems: "center",
              gap: "5px",
              width: "40px",
              height: "40px",
              background: "rgba(255,255,255,0.06)",
              border: "1px solid rgba(255,255,255,0.1)",
              borderRadius: "9px",
              cursor: "pointer",
              padding: 0,
              flexShrink: 0,
            }}
          >
            {[0, 1, 2].map((i) => (
              <span
                key={i}
                style={{
                  display: "block",
                  width: "18px",
                  height: "2px",
                  background: "#ffffff",
                  borderRadius: "2px",
                  transition: "transform 0.25s ease, opacity 0.25s ease",
                  transform:
                    menuOpen
                      ? i === 0
                        ? "translateY(7px) rotate(45deg)"
                        : i === 2
                        ? "translateY(-7px) rotate(-45deg)"
                        : "scaleX(0)"
                      : "none",
                  opacity: menuOpen && i === 1 ? 0 : 1,
                }}
              />
            ))}
          </button>
        </nav>
      </header>

      {/* ── Mobile Drawer ── */}
      <div
        className="mobile-drawer"
        style={{
          position: "fixed",
          inset: 0,
          zIndex: 40,
          pointerEvents: menuOpen ? "auto" : "none",
        }}
      >
        {/* Backdrop */}
        <div
          onClick={() => setMenuOpen(false)}
          style={{
            position: "absolute",
            inset: 0,
            background: "rgba(0,0,0,0.55)",
            opacity: menuOpen ? 1 : 0,
            transition: "opacity 0.3s ease",
          }}
        />

        {/* Panel */}
        <div
          style={{
            position: "absolute",
            top: 0,
            right: 0,
            width: "min(300px, 85vw)",
            height: "100%",
            background: "rgba(12,10,20,0.97)",
            backdropFilter: "blur(24px)",
            WebkitBackdropFilter: "blur(24px)",
            borderLeft: "1px solid rgba(255,255,255,0.08)",
            transform: menuOpen ? "translateX(0)" : "translateX(100%)",
            transition: "transform 0.32s cubic-bezier(0.4,0,0.2,1)",
            display: "flex",
            flexDirection: "column",
            padding: "80px 28px 36px",
            gap: "6px",
          }}
        >
          {NAV_LINKS.map((link, i) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              style={{
                display: "block",
                padding: "13px 16px",
                borderRadius: "10px",
                fontFamily: "'Outfit', 'DM Sans', sans-serif",
                fontWeight: 500,
                fontSize: "16px",
                color: "rgba(255,255,255,0.82)",
                textDecoration: "none",
                transition: "background 0.15s, color 0.15s",
                opacity: menuOpen ? 1 : 0,
                transform: menuOpen ? "translateX(0)" : "translateX(20px)",
                transitionDelay: menuOpen ? `${i * 60}ms` : "0ms",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = "rgba(168,85,247,0.12)";
                e.currentTarget.style.color = "#ffffff";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = "transparent";
                e.currentTarget.style.color = "rgba(255,255,255,0.82)";
              }}
            >
              {link.label}
            </Link>
          ))}

          <div
            style={{
              height: "1px",
              background: "rgba(255,255,255,0.08)",
              margin: "12px 0",
            }}
          />

          <Link
            href="/login"
            onClick={() => setMenuOpen(false)}
            style={{
              display: "block",
              padding: "13px 16px",
              borderRadius: "10px",
              fontFamily: "'Outfit', 'DM Sans', sans-serif",
              fontWeight: 500,
              fontSize: "16px",
              color: "#a78bfa",
              textDecoration: "none",
              transition: "background 0.15s",
            }}
            onMouseEnter={(e) => { e.currentTarget.style.background = "rgba(168,85,247,0.1)"; }}
            onMouseLeave={(e) => { e.currentTarget.style.background = "transparent"; }}
          >
            Sign In
          </Link>

          <Link
            href="/register"
            onClick={() => setMenuOpen(false)}
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              padding: "13px 16px",
              borderRadius: "10px",
              fontFamily: "'Outfit', 'DM Sans', sans-serif",
              fontWeight: 600,
              fontSize: "16px",
              color: "#ffffff",
              textDecoration: "none",
              background: "linear-gradient(135deg, #9333ea 0%, #7c3aed 100%)",
              boxShadow: "0 2px 16px rgba(124,58,237,0.4)",
              marginTop: "4px",
            }}
          >
            Get Started
          </Link>
        </div>
      </div>

      {/* ── Responsive styles ── */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@400;500;600;700&display=swap');

        .desktop-nav,
        .desktop-cta {
          display: flex;
        }

        .hamburger {
          display: none !important;
        }

        @media (max-width: 768px) {
          .desktop-nav,
          .desktop-cta {
            display: none !important;
          }
          .hamburger {
            display: flex !important;
          }
        }
      `}</style>
    </>
  );
}