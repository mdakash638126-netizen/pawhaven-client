
"use client";

import { Quote, Heart, PawPrint, ArrowUpRight } from "lucide-react";

const stories = [
  {
    adopter: "Nusrat Jahan",
    petInfo: "Adopted Max • Dhaka, Bangladesh",
    story:
      "The entire adoption workflow was transparent and fast. Max settled into our home within two days and brings endless joy every morning.",
    initials: "NJ",
    color: "bg-rose-500/15 text-rose-400",
    glow: "hover:border-rose-500/40 hover:shadow-rose-500/10",
  },
  {
    adopter: "Tanvir Ahmed",
    petInfo: "Adopted Luna • Chittagong, Bangladesh",
    story:
      "Having Luna's vaccination and medical status verified upfront gave our family complete peace of mind from day one.",
    initials: "TA",
    color: "bg-cyan-500/15 text-cyan-400",
    glow: "hover:border-cyan-500/40 hover:shadow-cyan-500/10",
  },
  {
    adopter: "Sadia Rahman",
    petInfo: "Adopted Charlie • Sylhet, Bangladesh",
    story:
      "A reliable sanctuary platform where pet owners and adopters connect directly with genuine care and trust.",
    initials: "SR",
    color: "bg-emerald-500/15 text-emerald-400",
    glow: "hover:border-emerald-500/40 hover:shadow-emerald-500/10",
  },
];

export default function SuccessStoriesSection() {
  return (
    <section className="relative overflow-hidden border-t border-slate-800/80 bg-[#060A12] px-4 py-24 text-white sm:px-6 lg:px-8">

      {/* Background Decorations */}
      <div className="pointer-events-none absolute -left-32 top-20 h-72 w-72 rounded-full bg-rose-500/5 blur-[100px]" />
      <div className="pointer-events-none absolute -right-32 bottom-0 h-72 w-72 rounded-full bg-cyan-500/5 blur-[100px]" />

      <div className="relative z-10 mx-auto max-w-7xl">

        {/* Section Header */}
        <div className="mx-auto mb-16 max-w-3xl text-center">

          <div className="mb-5 flex items-center justify-center gap-3">
            <div className="h-px w-12 bg-gradient-to-r from-transparent to-rose-400" />
            <Heart size={25} className="fill-rose-500/20 text-rose-400" />
            <div className="h-px w-12 bg-gradient-to-l from-transparent to-cyan-400" />
          </div>

          <h2 className="text-3xl font-black tracking-tight sm:text-5xl lg:text-6xl">
            Adoption{" "}
            <span className="bg-gradient-to-r from-emerald-400 via-teal-400 to-cyan-400 bg-clip-text text-transparent">
              Success
            </span>{" "}
            <span className="text-white">Stories</span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-slate-400 sm:text-base">
            Every adoption creates a beautiful new beginning.
            Discover the joy of bringing a loving companion home.
          </p>

          <div className="mx-auto mt-6 h-1 w-20 rounded-full bg-gradient-to-r from-emerald-400 to-cyan-400" />
        </div>

        {/* Story Cards */}
        <div className="grid grid-cols-1 gap-7 md:grid-cols-3">

          {stories.map((item) => (
            <article
              key={item.adopter}
              className={`group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-slate-800/80 bg-[#0B101B] p-7 shadow-xl transition-all duration-500 hover:-translate-y-3 hover:shadow-2xl sm:p-8 ${item.glow}`}
            >

              {/* Background Glow */}
              <div className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full bg-rose-500/0 blur-3xl transition-all duration-500 group-hover:bg-rose-500/10" />

              {/* Sample Badge */}
              <div className="absolute right-6 top-6 rounded-full border border-slate-700/70 bg-[#060A12] px-3 py-1 text-[9px] font-bold tracking-widest text-slate-500">
                SAMPLE STORY
              </div>

              {/* Quote Icon */}
              <div className="relative mb-6 flex h-14 w-14 items-center justify-center rounded-2xl border border-white/5 bg-cyan-500/10 transition-all duration-500 group-hover:scale-110 group-hover:rotate-3 group-hover:bg-rose-500/15">
                <Quote
                  size={27}
                  className="text-cyan-400 transition-colors duration-500 group-hover:text-rose-400"
                />
              </div>

              {/* Story */}
              <div className="relative flex-1">

                <p className="text-sm leading-8 text-slate-300 transition-colors duration-300 group-hover:text-white">
                  &ldquo;{item.story}&rdquo;
                </p>

                <div className="mt-6 flex items-center gap-1.5">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Heart
                      key={star}
                      size={13}
                      className="fill-rose-400 text-rose-400"
                    />
                  ))}
                </div>

              </div>

              {/* Adopter Information */}
              <div className="relative mt-7 flex items-center gap-4 border-t border-slate-800 pt-6">

                {/* Avatar */}
                <div className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl text-sm font-black ${item.color}`}>
                  {item.initials}
                </div>

                <div className="min-w-0 flex-1">
                  <h3 className="truncate text-sm font-extrabold text-white transition-colors duration-300 group-hover:text-emerald-300">
                    {item.adopter}
                  </h3>

                  <p className="mt-1 text-[11px] font-semibold leading-relaxed text-emerald-400">
                    {item.petInfo}
                  </p>
                </div>

                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/5 text-slate-500 transition-all duration-300 group-hover:translate-x-1 group-hover:text-emerald-400">
                  <ArrowUpRight size={18} />
                </div>

              </div>

              {/* Bottom Accent */}
              <div className="absolute bottom-0 left-0 h-1 w-0 bg-gradient-to-r from-emerald-400 to-cyan-400 transition-all duration-500 group-hover:w-full" />

            </article>
          ))}

        </div>

        {/* Bottom Message */}
        <div className="mt-14 text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-slate-800 bg-[#0B101B] px-6 py-3">
            <PawPrint size={17} className="text-emerald-400" />
            <span className="text-xs font-semibold text-slate-400 sm:text-sm">
              Every pet deserves a loving home.
            </span>
            <Heart size={15} className="fill-rose-500 text-rose-500" />
          </div>
        </div>

      </div>
    </section>
  );
}
