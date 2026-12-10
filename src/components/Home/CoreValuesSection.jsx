
"use client";

import { Heart, Home, Shield, PawPrint, ArrowUpRight } from "lucide-react";

const coreValues = [
  {
    icon: Heart,
    iconWrapClass: "bg-emerald-500/15 text-emerald-400 group-hover:bg-rose-500/15 group-hover:text-rose-400",
    glowClass: "hover:border-emerald-500/50 hover:shadow-emerald-500/10",
    title: "Compassion First",
    description:
      "We believe every pet deserves love, care, and a safe home. Our mission is to connect homeless pets with people who genuinely care.",
  },
  {
    icon: Home,
    iconWrapClass: "bg-cyan-500/15 text-cyan-400 group-hover:bg-cyan-500/25 group-hover:text-cyan-300",
    glowClass: "hover:border-cyan-500/50 hover:shadow-cyan-500/10",
    title: "Meaningful Connections",
    description:
      "We make pet adoption easier by helping potential adopters discover pets that match their lifestyle and living environment.",
  },
  {
    icon: Shield,
    iconWrapClass: "bg-violet-500/15 text-violet-400 group-hover:bg-violet-500/25 group-hover:text-violet-300",
    glowClass: "hover:border-violet-500/50 hover:shadow-violet-500/10",
    title: "Trust & Transparency",
    description:
      "We aim to create a reliable adoption experience through transparent pet information, clear communication, and responsible adoption practices.",
  },
];

export default function CoreValuesSection() {
  return (
    <section className="relative overflow-hidden border-t border-slate-800/80 bg-[#060A12] px-4 py-24 text-white sm:px-6 lg:px-8">

      {/* Background Decorations */}
      <div className="pointer-events-none absolute -left-32 top-20 h-72 w-72 rounded-full bg-emerald-500/5 blur-[100px]" />
      <div className="pointer-events-none absolute -right-32 bottom-0 h-72 w-72 rounded-full bg-cyan-500/5 blur-[100px]" />

      <div className="relative z-10 mx-auto max-w-7xl">

        {/* Section Header */}
        <div className="mx-auto mb-16 max-w-3xl text-center">

          <div className="mb-5 flex items-center justify-center gap-3">
            <div className="h-px w-12 bg-gradient-to-r from-transparent to-emerald-400" />
            <PawPrint size={27} className="text-emerald-400" />
            <div className="h-px w-12 bg-gradient-to-l from-transparent to-cyan-400" />
          </div>

          <h2 className="text-3xl font-black tracking-tight sm:text-5xl lg:text-6xl">
            Our{" "}
            <span className="bg-gradient-to-r from-emerald-400 via-teal-400 to-cyan-400 bg-clip-text text-transparent">
              Core Values
            </span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-slate-400 sm:text-base">
            Building a better future for pets through compassion,
            meaningful connections, and responsible adoption.
          </p>

          <div className="mx-auto mt-6 h-1 w-20 rounded-full bg-gradient-to-r from-emerald-400 to-cyan-400" />
        </div>

        {/* Core Value Cards */}
        <div className="grid grid-cols-1 gap-7 md:grid-cols-3">

          {coreValues.map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.title}
                className={`group relative overflow-hidden rounded-3xl border border-slate-800/80 bg-[#0B101B] p-8 text-center shadow-xl transition-all duration-500 hover:-translate-y-3 hover:shadow-2xl ${item.glowClass}`}
              >

                {/* Card Background Glow */}
                <div className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full bg-emerald-500/0 blur-3xl transition-all duration-500 group-hover:bg-emerald-500/10" />

                {/* Floating Heart - Visible on Hover */}
                <Heart
                  size={19}
                  className="absolute right-7 top-7 fill-transparent text-rose-500 opacity-0 transition-all duration-500 group-hover:scale-125 group-hover:fill-rose-500 group-hover:opacity-100"
                />

                {/* Main Icon */}
                <div className="relative mx-auto mb-7 flex h-20 w-20 items-center justify-center rounded-3xl border border-white/5 transition-all duration-500 group-hover:scale-110 group-hover:rotate-3">
                  <div className={`absolute inset-0 rounded-3xl blur-xl opacity-0 transition-all duration-500 group-hover:opacity-100 ${item.icon === Heart ? "bg-rose-500/20" : "bg-cyan-500/15"}`} />

                  <div className={`relative flex h-full w-full items-center justify-center rounded-3xl transition-all duration-500 ${item.iconWrapClass}`}>
                    <Icon
                      size={34}
                      strokeWidth={1.8}
                      className={item.icon === Heart ? "transition-all duration-500 group-hover:fill-rose-500 group-hover:text-rose-500" : "transition-transform duration-500 group-hover:scale-110"}
                    />
                  </div>
                </div>

                {/* Card Content */}
                <h3 className="relative text-xl font-extrabold text-white transition-colors duration-300 group-hover:text-emerald-300 sm:text-2xl">
                  {item.title}
                </h3>

                <p className="relative mt-4 text-sm leading-7 text-slate-400 transition-colors duration-300 group-hover:text-slate-300">
                  {item.description}
                </p>

                {/* Bottom Accent */}
                <div className="mx-auto mt-7 h-1 w-0 rounded-full bg-gradient-to-r from-emerald-400 to-cyan-400 transition-all duration-500 group-hover:w-20" />

                {/* Bottom Right Arrow */}
                <div className="absolute bottom-6 right-6 flex h-8 w-8 items-center justify-center rounded-full bg-white/5 text-slate-500 opacity-0 transition-all duration-300 group-hover:translate-x-1 group-hover:opacity-100 group-hover:text-emerald-400">
                  <ArrowUpRight size={17} />
                </div>

              </div>
            );
          })}

        </div>
      </div>
    </section>
  );
}
