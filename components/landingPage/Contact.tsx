"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Check, Copy } from "lucide-react";
import { bioData } from "@/data/bio";
import { getAssetPath } from "@/lib/utils";

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);

  const copyEmail = () => {
    navigator.clipboard.writeText(bioData.links.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(
      `Portfolio Inquiry from ${name || "Visitor"}`
    );
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\n\n${message}`
    );
    window.location.href = `mailto:${bioData.links.email}?subject=${subject}&body=${body}`;
    setSent(true);
    setTimeout(() => setSent(false), 3000);
  };

  return (
    <footer
      id="contact"
      className="bg-transparent pt-28 pb-12 px-6 md:px-12 border-t border-[#e8e4dc]/[0.08]"
    >
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 pb-20 border-b border-white/[0.08]">
          {/* Left: Minimal Contact Info (mirroring template bottom panel) */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 flex flex-col justify-between space-y-10"
          >
            <div>
              <span className="text-[11px] font-mono tracking-[0.28em] text-white/40 uppercase block mb-3">
                06 / Contact
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white mb-4">
                CONTACT
              </h2>
              <p className="text-sm text-white/55 font-light leading-relaxed max-w-sm">
                Open to software engineering roles, backend &amp; AI systems
                collaboration, and technical conversations.
              </p>
            </div>

            <div className="space-y-6 text-sm">
              <div>
                <span className="text-[10px] font-mono uppercase tracking-[0.22em] text-white/35 block mb-1">
                  Location
                </span>
                <p className="text-white/80 font-light">{bioData.location}</p>
              </div>

              <div>
                <span className="text-[10px] font-mono uppercase tracking-[0.22em] text-white/35 block mb-1">
                  E-Mail
                </span>
                <div className="flex items-center gap-3">
                  <a
                    href={`mailto:${bioData.links.email}`}
                    className="text-white/85 hover:text-white transition-colors break-all"
                  >
                    {bioData.links.email}
                  </a>
                  <button
                    onClick={copyEmail}
                    aria-label="Copy email address"
                    className="text-white/40 hover:text-white transition-colors"
                  >
                    {copied ? (
                      <Check className="w-3.5 h-3.5 text-[#1DB954]" />
                    ) : (
                      <Copy className="w-3.5 h-3.5" />
                    )}
                  </button>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-5 pt-2 text-xs font-mono uppercase tracking-[0.18em]">
                <a
                  href={bioData.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white/50 hover:text-white inline-flex items-center gap-1 transition-colors"
                >
                  <span>GitHub</span>
                  <ArrowUpRight className="w-3 h-3" />
                </a>
                <a
                  href={bioData.links.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white/50 hover:text-white inline-flex items-center gap-1 transition-colors"
                >
                  <span>LinkedIn</span>
                  <ArrowUpRight className="w-3 h-3" />
                </a>
                <a
                  href={bioData.links.leetcode}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white/50 hover:text-white inline-flex items-center gap-1 transition-colors"
                >
                  <span>LeetCode</span>
                  <ArrowUpRight className="w-3 h-3" />
                </a>
                <a
                  href={getAssetPath("/Sai_Resume.pdf")}
                  download="Sai_Amirthesh_Resume.pdf"
                  className="text-white/50 hover:text-white inline-flex items-center gap-1 transition-colors"
                >
                  <span>Resume</span>
                  <ArrowUpRight className="w-3 h-3" />
                </a>
              </div>
            </div>
          </motion.div>

          {/* Right: Minimalist Contact Form Card (mirroring template right panel) */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="lg:col-span-7 bg-[#080a0e]/82 backdrop-blur-md border border-[#e8e4dc]/12 p-7 sm:p-10"
          >
            <h3 className="font-display text-lg font-bold tracking-wider uppercase text-white mb-8">
              Contact Form
            </h3>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your Name"
                  className="w-full bg-transparent border-b border-white/15 focus:border-white py-3 text-sm text-white placeholder:text-white/30 focus:outline-none transition-colors"
                />
              </div>
              <div>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Your E-Mail"
                  className="w-full bg-transparent border-b border-white/15 focus:border-white py-3 text-sm text-white placeholder:text-white/30 focus:outline-none transition-colors"
                />
              </div>
              <div>
                <textarea
                  rows={3}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Message"
                  className="w-full bg-transparent border-b border-white/15 focus:border-white py-3 text-sm text-white placeholder:text-white/30 focus:outline-none transition-colors resize-none"
                />
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  className="w-full sm:w-auto px-8 py-3 bg-[#141414] hover:bg-white text-white hover:text-black border border-white/20 hover:border-white text-xs font-mono tracking-[0.22em] uppercase transition-all duration-200"
                >
                  {sent ? "Opening Mail Client..." : "Send Message"}
                </button>
              </div>
            </form>
          </motion.div>
        </div>

        {/* Bottom Copyright */}
        <div className="pt-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-[11px] font-mono text-white/35">
          <p>© {new Date().getFullYear()} Sai Amirthesh</p>
          <div className="flex flex-wrap justify-center items-center gap-5 sm:gap-6 uppercase tracking-[0.18em] text-[10px]">
            <a href="#academics" className="hover:text-white transition-colors">
              Academics
            </a>
            <a href="#internships" className="hover:text-white transition-colors">
              Internships
            </a>
            <a href="#projects" className="hover:text-white transition-colors">
              Projects
            </a>
            <a href="#skills" className="hover:text-white transition-colors">
              Skills
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
