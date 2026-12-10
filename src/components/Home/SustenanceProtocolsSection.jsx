
"use client";

import {
  Utensils,
  ShowerHead,
  BriefcaseMedical,
  PawPrint,
  ArrowUpRight,
} from "lucide-react";

const protocols = [
  {
    icon: Utensils,
    iconWrapClass: "bg-amber-500/15 text-amber-400",
    glowClass: "hover:border-amber-500/50 hover:shadow-amber-500/10",
    glowColor: "bg-amber-500/15",
    title: "Healthy Nutrition",
    description:
      "Provide your pet with balanced, nutritious food based on their age, size, activity level, and individual dietary needs.",
    tag: "DAILY CARE",
  },
  {
    icon: ShowerHead,
    iconWrapClass: "bg-blue-500/15 text-blue-400",
    glowClass: "hover:border-blue-500/50 hover:shadow-blue-500/10",
    glowColor: "bg-blue-500/15",
    title: "Grooming & Hygiene",
    description:
      "Keep your companion clean and comfortable with regular bathing, brushing, nail trimming, and proper hygiene routines.",
    tag: "GROOMING",
  },
  {
    icon: BriefcaseMedical,
    iconWrapClass: "bg-emerald-500/15 text-emerald-400",
    glowClass: "hover:border-emerald-500/50 hover:shadow-emerald-500/10",
    glowColor: "bg-emerald-500/15",
    title: "Health & Wellness",
    description:
      "Support your pet's well-being through regular veterinary checkups, recommended vaccinations, and preventive healthcare.",
    tag: "HEALTH CARE",
  },
];

export default function SustenanceProtocolsSection() {
  return (
    <section className="relative overflow-hidden border-t border-slate-800/80 bg-[#060A12] px-4 py-24 text-white sm:px-6 lg:px-8">

      {/* Background Decorations */}
      <div className="pointer-events-none absolute -left-32 top-20 h-72 w-72 rounded-full bg-amber-500/5 blur-[100px]" />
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
            Pet Care{" "}
            <span className="bg-gradient-to-r from-emerald-400 via-teal-400 to-cyan-400 bg-clip-text text-transparent">
              Essentials
            </span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-slate-400 sm:text-base">
            Simple everyday care tips to keep your furry friends
            healthy, happy, and full of life.
          </p>

          <div className="mx-auto mt-6 h-1 w-20 rounded-full bg-gradient-to-r from-emerald-400 to-cyan-400" />
        </div>

        {/* Care Cards */}
        <div className="grid grid-cols-1 gap-7 md:grid-cols-3">

          {protocols.map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.title}
                className={`group relative flex flex-col items-center overflow-hidden rounded-3xl border border-slate-800/80 bg-[#0B101B] p-8 text-center shadow-xl transition-all duration-500 hover:-translate-y-3 hover:shadow-2xl ${item.glowClass}`}
              >

                {/* Background Glow */}
                <div
                  className={`pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full opacity-0 blur-3xl transition-all duration-500 group-hover:opacity-100 ${item.glowColor}`}
                />

                {/* Top Badge */}
                <div className="absolute right-6 top-6 rounded-full border border-slate-700/70 bg-[#060A12] px-3 py-1 text-[9px] font-bold tracking-widest text-slate-500 transition-colors duration-300 group-hover:text-white">
                  {item.tag}
                </div>

                {/* Icon */}
                <div className="relative mb-7 mt-8 flex h-20 w-20 items-center justify-center rounded-3xl border border-white/5 transition-all duration-500 group-hover:scale-110 group-hover:rotate-3">

                  <div
                    className={`absolute inset-0 rounded-3xl opacity-0 blur-xl transition-all duration-500 group-hover:opacity-100 ${item.glowColor}`}
                  />

                  <div
                    className={`relative flex h-full w-full items-center justify-center rounded-3xl transition-all duration-500 ${item.iconWrapClass}`}
                  >
                    <Icon
                      size={34}
                      strokeWidth={1.8}
                      className="transition-transform duration-500 group-hover:scale-110"
                    />
                  </div>
                </div>

                {/* Content */}
                <h3 className="relative text-xl font-extrabold text-white transition-colors duration-300 group-hover:text-emerald-300 sm:text-2xl">
                  {item.title}
                </h3>

                <p className="relative mt-4 text-sm leading-7 text-slate-400 transition-colors duration-300 group-hover:text-slate-300">
                  {item.description}
                </p>

                {/* Bottom Accent */}
                <div className="mx-auto mt-7 h-1 w-0 rounded-full bg-gradient-to-r from-emerald-400 to-cyan-400 transition-all duration-500 group-hover:w-20" />

                {/* Arrow */}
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
