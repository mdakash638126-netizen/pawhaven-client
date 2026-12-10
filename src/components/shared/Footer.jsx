"use client";

import { useState } from "react";
import Link from "next/link";
import { PawPrint, ArrowRight } from "lucide-react";
import { FaGithub, FaLinkedinIn, FaInstagram } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import toast from "react-hot-toast";

export default function Footer() {
  const [email, setEmail] = useState("");

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    toast.success("Subscribed to sanctuary updates!");
    setEmail("");
  };

  return (
    <footer className="bg-[#080C14] text-white border-t border-white/15">
      <div className="mx-auto max-w-7xl px-5 lg:px-8 pt-16 pb-10">
        {/* Main 4-Column Grid */}
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-12">
          {/* Column 1: Brand & Socials (4 cols) */}
          <div className="lg:col-span-4 space-y-5">
            <Link href="/" className="inline-flex items-center gap-3 group">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 border border-white/15 text-[#F4A261] group-hover:bg-[#F4A261] group-hover:text-[#123B2B] transition-colors">
                <PawPrint size={20} />
              </div>
              <span className="text-xl font-extrabold tracking-tight">
                Pet <span className="text-[#F4A261]">Adoption</span>
              </span>
            </Link>

            <p className="text-sm leading-relaxed text-white/70 max-w-xs">
              Automating biological sanctuary tracking and creating seamless
              transitions for domestic companions worldwide.
            </p>

            {/* Social Icons */}
            <div className="flex items-center gap-3 pt-1">
              <a
                href="https://github.com/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#0E2F22] border border-white/15 text-white/75 hover:border-[#F4A261] hover:text-[#F4A261] transition"
              >
                <FaGithub size={17} />
              </a>

              <a
                href="https://www.linkedin.com/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#0E2F22] border border-white/15 text-white/75 hover:border-[#F4A261] hover:text-[#F4A261] transition"
              >
                <FaLinkedinIn size={17} />
              </a>

              <a
                href="https://x.com/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="X (Twitter)"
                className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#0E2F22] border border-white/15 text-white/75 hover:border-[#F4A261] hover:text-[#F4A261] transition"
              >
                <FaXTwitter size={16} />
              </a>

              <a
                href="https://www.instagram.com/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#0E2F22] border border-white/15 text-white/75 hover:border-[#F4A261] hover:text-[#F4A261] transition"
              >
                <FaInstagram size={17} />
              </a>
            </div>
          </div>

          {/* Column 2: Platform (2 cols) */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-bold uppercase tracking-widest text-white mb-5">
              Platform
            </h3>
            <ul className="space-y-3.5 text-sm text-white/70">
              <li>
                <Link href="/pets" className="hover:text-[#F4A261] transition">
                  Explore Listings
                </Link>
              </li>
              <li>
                <Link
                  href="/dashboard/add-pet"
                  className="hover:text-[#F4A261] transition"
                >
                  Rehome Protocol
                </Link>
              </li>
              <li>
                <Link href="/#safety" className="hover:text-[#F4A261] transition">
                  Safety Metrics
                </Link>
              </li>
              <li>
                <Link
                  href="/dashboard/my-requests"
                  className="hover:text-[#F4A261] transition"
                >
                  Verification Log
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Resources & Contact (2 cols) */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-bold uppercase tracking-widest text-white mb-5">
              Resources
            </h3>
            <ul className="space-y-3.5 text-sm text-white/70">
              <li>
                <Link href="/#tips" className="hover:text-[#F4A261] transition">
                  Pet Care Guides
                </Link>
              </li>
              <li>
                <Link
                  href="/#stories"
                  className="hover:text-[#F4A261] transition"
                >
                  Success Stories
                </Link>
              </li>
              <li>
                <a
                  href="mailto:support@petadoption.com"
                  className="hover:text-[#F4A261] transition"
                >
                  support@petadoption.com
                </a>
              </li>
              <li>
                <a
                  href="tel:+8801712345678"
                  className="hover:text-[#F4A261] transition"
                >
                  +880 1712-345678
                </a>
              </li>
            </ul>
          </div>

          {/* Column 4: Data Streams / Newsletter (4 cols) */}
          <div className="lg:col-span-4 space-y-4">
            <h3 className="text-xs font-bold uppercase tracking-widest text-white">
              Data Streams
            </h3>
            <p className="text-sm leading-relaxed text-white/70">
              Subscribe to our automated validation logs and emergency sanctuary
              alerts.
            </p>

            <form
              onSubmit={handleSubscribe}
              className="flex items-center rounded-2xl bg-[#0E2F22] border border-white/15 p-1.5 focus-within:border-[#F4A261] transition"
            >
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Secure Email Access"
                required
                className="w-full bg-transparent px-3.5 py-2 text-sm text-white placeholder:text-white/45 focus:outline-none"
              />
              <button
                type="submit"
                aria-label="Subscribe"
                className="flex h-10 w-11 shrink-0 items-center justify-center rounded-xl bg-[#F4A261] text-[#123B2B] hover:bg-[#e8914d] transition cursor-pointer"
              >
                <ArrowRight size={18} />
              </button>
            </form>
          </div>
        </div>

        {/* Bottom Copyright & Legal Bar */}
        <div className="mt-14 pt-6 border-t border-white/15 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] font-medium tracking-wider uppercase text-white/55">
          {/* <p>© {new Date().getFullYear()} PETADOPTION NODE. ALL RIGHTS RESERVED.</p> */}

          <div className="flex items-center gap-6">
            <Link href="/privacy" className="hover:text-[#F4A261] transition">
              Privacy Paradigm
            </Link>
            <Link href="/terms" className="hover:text-[#F4A261] transition">
              Terms of Grid
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}