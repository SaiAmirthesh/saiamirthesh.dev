"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import Link from "next/link";
import { getAssetPath } from "@/lib/utils";

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navLinks = [
    { name: "ACADEMICS", href: "#academics" },
    { name: "INTERNSHIPS", href: "#internships" },
    { name: "PROJECTS", href: "#projects" },
    { name: "SKILLS", href: "#skills" },
    { name: "ACTIVITY", href: "#activity" },
    { name: "CONTACT", href: "#contact" },
  ];

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-[#060606]/85 backdrop-blur-md border-b border-white/[0.06]"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12 h-20 flex items-center justify-between">
          {/* Minimalist Monogram */}
          <Link
            href="#hero"
            className="font-display text-xl font-bold tracking-[-0.06em] text-white hover:opacity-75 transition-opacity"
            aria-label="Sai Amirthesh Home"
          >
            SA
          </Link>

          {/* Minimalist Top-Right Navigation */}
          <nav className="hidden md:flex items-center gap-4 lg:gap-7">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="text-[10px] font-medium tracking-[0.16em] lg:tracking-[0.22em] text-white/50 hover:text-white transition-colors duration-200 uppercase"
              >
                {link.name}
              </Link>
            ))}
            <a
              href={getAssetPath("/Sai_Resume.pdf")}
              download="Sai_Amirthesh_Resume.pdf"
              className="text-[10px] font-medium tracking-[0.16em] lg:tracking-[0.22em] text-white/85 hover:text-white border border-white/15 hover:border-white/40 px-2.5 lg:px-3 py-1.5 transition-all duration-200 uppercase shrink-0"
            >
              RESUME
            </a>
          </nav>

          {/* Mobile toggle */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden p-2 text-white/70 hover:text-white focus:outline-none"
            aria-label="Toggle Menu"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="md:hidden fixed inset-x-0 top-20 z-40 bg-[#080808]/98 backdrop-blur-xl border-b border-white/10 px-6 py-6 flex flex-col gap-4"
          >
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="text-xs font-medium tracking-[0.22em] text-white/75 hover:text-white py-2 uppercase"
              >
                {link.name}
              </Link>
            ))}
            <div className="pt-3 border-t border-white/10">
              <a
                href={getAssetPath("/Sai_Resume.pdf")}
                download="Sai_Amirthesh_Resume.pdf"
                className="inline-block text-xs tracking-[0.18em] text-white border border-white/20 px-4 py-2 uppercase"
              >
                Resume PDF
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
