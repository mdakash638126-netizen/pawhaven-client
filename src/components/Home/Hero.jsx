
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  ShieldCheck,
  Stethoscope,
  Activity,
  PawPrint,
  Heart,
  ArrowRight,
  MapPin,
  ChevronLeft,
  ChevronRight,
  Sparkles,
} from "lucide-react";
import Image from "next/image";

const API_URL = (
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:5001"
).replace(/\/+$/, "");

const FALLBACK_IMAGE =
  "https://images.unsplash.com/photo-1543466835-00a7907e9de1?auto=format&fit=crop&w=900&q=80";

const fallbackPet = {
  _id: "default-pet",
  petName: "Your New Companion",
  breed: "Waiting for a loving home",
  age: "Meet your friend",
  location: "PawHaven",
  image: FALLBACK_IMAGE,
  healthStatus: "Check pet details",
  vaccinationStatus: "See profile",
};

export default function HeroBanner() {
  const [pets, setPets] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [loading, setLoading] = useState(true);
  const [paused, setPaused] = useState(false);
  const [apiError, setApiError] = useState(false);

  // Fetch real pet data from MongoDB API
  useEffect(() => {
    const controller = new AbortController();

    async function fetchPets() {
      try {
        setLoading(true);

        const response = await fetch(
          `${API_URL}/api/pets?sort=newest`,
          {
            signal: controller.signal,
            cache: "no-store",
          }
        );

        if (!response.ok) {
          throw new Error("Failed to fetch pets.");
        }

        const result = await response.json();

        const availablePets = (result.data || []).filter(
          (pet) =>
            pet.status === "available" &&
            (pet.image || pet.imageUrl)
        );

        setPets(availablePets);
        setApiError(false);
      } catch (error) {
        if (error.name !== "AbortError") {
          console.error("Hero pets fetch error:", error);
          setApiError(true);
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    fetchPets();

    return () => controller.abort();
  }, []);

  // Automatically change pet every 5 seconds
  useEffect(() => {
    if (pets.length <= 1 || paused) return;

    const interval = setInterval(() => {
      setCurrentIndex((previousIndex) => {
        return (previousIndex + 1) % pets.length;
      });
    }, 5000);

    return () => clearInterval(interval);
  }, [pets.length, paused]);

  const activePet = pets.length
    ? pets[currentIndex % pets.length]
    : fallbackPet;

  const activeImage = activePet.image || activePet.imageUrl || FALLBACK_IMAGE;

  // Manual slider controls
  const showPrevious = () => {
    if (!pets.length) return;

    setCurrentIndex((previousIndex) =>
      previousIndex === 0 ? pets.length - 1 : previousIndex - 1
    );
  };

  const showNext = () => {
    if (!pets.length) return;

    setCurrentIndex((previousIndex) =>
      (previousIndex + 1) % pets.length
    );
  };

  return (
    <section className="relative overflow-hidden bg-[#080C14] py-14 text-white lg:py-20">
      {/* Background Glow */}
      <div className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-emerald-500/10 blur-3xl" />
      <div className="pointer-events-none absolute bottom-0 left-1/4 h-80 w-80 rounded-full bg-emerald-500/5 blur-3xl" />

      <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">

        {/* LEFT CONTENT */}
        <div className="space-y-6 lg:col-span-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-4 py-2 text-sm font-medium text-emerald-400">
            <Sparkles className="h-4 w-4" />
            Find Your Forever Companion
          </div>

          <h1 className="text-4xl font-extrabold leading-[1.12] tracking-tight sm:text-5xl xl:text-6xl">
            Embrace The
            <br />
            Journey.
            <br />
            <span className="text-emerald-400">Adopt Your</span>
            <br />
            <span className="text-emerald-400">
              True Companion.
            </span>
          </h1>

          <p className="max-w-xl text-base leading-relaxed text-slate-400 sm:text-lg">
            Discover pets looking for a loving home. Explore their
            profiles, learn about their health information, and
            take the first step toward a lifelong friendship.
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-2">
            <Link
              href="/all-pets"
              className="inline-flex items-center gap-2 rounded-lg bg-emerald-500 px-6 py-3.5 text-sm font-semibold tracking-wide text-slate-950 transition hover:-translate-y-1 hover:bg-emerald-400"
            >
              Adopt Now
              <ArrowRight className="h-4 w-4" />
            </Link>

            <Link
              href="/dashboard/add-pet"
              className="inline-flex items-center justify-center rounded-lg border border-slate-800 bg-slate-900/90 px-6 py-3.5 text-sm font-semibold tracking-wide text-slate-200 transition hover:-translate-y-1 hover:bg-slate-800"
            >
              REHOME A PET
            </Link>
          </div>

          {/* Real API Information */}
          <div className="flex flex-wrap items-center gap-5 border-t border-slate-800/80 pt-6">
            <div className="flex items-center gap-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500/10">
                <PawPrint className="h-5 w-5 text-emerald-400" />
              </div>
              <div>
                <p className="text-lg font-bold text-white">
                  {loading ? "..." : pets.length}
                </p>
                <p className="text-xs text-slate-500">
                  Available Pets
                </p>
              </div>
            </div>

            <div className="h-9 w-px bg-slate-800" />

            <div className="flex items-center gap-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-500/10">
                <ShieldCheck className="h-5 w-5 text-blue-400" />
              </div>
              <div>
                <p className="text-sm font-bold text-white">
                  Pet Profiles
                </p>
                <p className="text-xs text-slate-500">
                  Health Information
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT: AUTOMATIC PET SLIDER */}
        <div className="relative flex justify-center lg:col-span-6">
          <div
            className="relative w-full max-w-md px-2 pb-8 pt-6 sm:px-6"
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
          >

            {/* TOP LEFT BADGE */}
            <div className="absolute left-0 top-0 z-20 hidden items-center gap-2.5 rounded-xl border border-slate-800 bg-slate-900/95 px-3.5 py-2 shadow-lg backdrop-blur-md sm:flex">
              <ShieldCheck className="h-4 w-4 shrink-0 text-emerald-400" />
              <div className="leading-tight">
                <p className="text-[10px] uppercase tracking-wider text-slate-400">
                  Pet Profile
                </p>
                <p className="text-xs font-semibold text-white">
                  {activePet.healthStatus || "Health Information"}
                </p>
              </div>
            </div>

            {/* TOP RIGHT BADGE */}
            <div className="absolute right-0 top-2 z-20 hidden items-center gap-2.5 rounded-xl border border-slate-800 bg-slate-900/95 px-3.5 py-2 shadow-lg backdrop-blur-md sm:flex">
              <Stethoscope className="h-4 w-4 shrink-0 text-emerald-400" />
              <div className="leading-tight">
                <p className="text-[10px] uppercase tracking-wider text-slate-400">
                  Vaccination
                </p>
                <p className="text-xs font-semibold text-white">
                  {activePet.vaccinationStatus || "Check Profile"}
                </p>
              </div>
            </div>

            {/* IMAGE CARD */}
            <div className="group relative overflow-hidden rounded-2xl border border-slate-800 bg-slate-900 shadow-2xl">

              <div className="relative h-[380px] overflow-hidden sm:h-[420px]">
               <Image
  key={activePet._id}
  src={activeImage || FALLBACK_IMAGE}
  alt={activePet.petName || "Adoptable pet"}
  width={800}
  height={600}
  onError={(event) => {
    event.currentTarget.src = FALLBACK_IMAGE;
  }}
  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105 animate-[petFade_700ms_ease-in-out]"
/>

                {/* Image Gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-black/10" />

                {/* Pet Details on Image */}
                <div className="absolute bottom-0 left-0 right-0 p-5 sm:p-6">
                  <div className="mb-3 flex items-center gap-2">
                    <span className="rounded-full bg-emerald-500 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-slate-950">
                      Available for Adoption
                    </span>
                    {activePet.featured && (
                      <span className="flex items-center gap-1 rounded-full border border-amber-400/30 bg-amber-400/15 px-3 py-1 text-[10px] font-semibold text-amber-300">
                        <Sparkles className="h-3 w-3" />
                        Featured
                      </span>
                    )}
                  </div>

                  <h2 className="text-3xl font-extrabold text-white">
                    {activePet.petName}
                  </h2>

                  <p className="mt-1 text-sm text-slate-300">
                    {activePet.breed || activePet.species}
                    {activePet.age ? ` • ${activePet.age}` : ""}
                  </p>

                  <div className="mt-3 flex items-center gap-1.5 text-sm text-slate-300">
                    <MapPin className="h-4 w-4 text-emerald-400" />
                    {activePet.location || "Location not specified"}
                  </div>

                  {activePet._id !== "default-pet" && (
                    <Link
                      href={`/pets/${activePet._id}`}
                      className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-emerald-400 transition hover:gap-3 hover:text-emerald-300"
                    >
                      View Pet Details
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  )}
                </div>
              </div>

              {/* SLIDER CONTROLS */}
              {pets.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={showPrevious}
                    aria-label="Previous pet"
                    className="absolute left-3 top-1/2 z-20 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-slate-950/70 text-white backdrop-blur-md transition hover:scale-110 hover:bg-emerald-500 hover:text-slate-950"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>

                  <button
                    type="button"
                    onClick={showNext}
                    aria-label="Next pet"
                    className="absolute right-3 top-1/2 z-20 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-slate-950/70 text-white backdrop-blur-md transition hover:scale-110 hover:bg-emerald-500 hover:text-slate-950"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </>
              )}
            </div>

            {/* BOTTOM RIGHT BADGE */}
            <div className="absolute bottom-0 right-2 z-20 hidden items-center gap-2.5 rounded-xl border border-slate-800 bg-slate-900/95 px-3.5 py-2 shadow-lg backdrop-blur-md sm:flex">
              <Activity className="h-4 w-4 shrink-0 text-emerald-400" />
              <div className="leading-tight">
                <p className="text-[10px] uppercase tracking-wider text-slate-400">
                  Spotlight
                </p>
                <p className="text-xs font-semibold text-white">
                  {pets.length ? `${currentIndex + 1} of ${pets.length} Pets` : "Discover Pets"}
                </p>
              </div>
            </div>

            {/* SLIDER DOTS */}
            {pets.length > 1 && (
              <div className="mt-5 flex items-center justify-center gap-2">
                {pets.map((pet, index) => (
                  <button
                    key={pet._id}
                    type="button"
                    onClick={() => setCurrentIndex(index)}
                    aria-label={`Show pet ${index + 1}`}
                    className={`h-2 rounded-full transition-all duration-300 ${
                      currentIndex === index
                        ? "w-8 bg-emerald-400"
                        : "w-2 bg-slate-600 hover:bg-slate-400"
                    }`}
                  />
                ))}
              </div>
            )}

            {/* SLIDER STATUS */}
            <p className="mt-3 text-center text-xs text-slate-500">
              {loading
                ? "Loading pets..."
                : apiError
                  ? "Unable to load live pet listings"
                  : pets.length > 1
                    ? paused
                      ? "Slider paused — move away to resume"
                      : "Discovering lovely companions automatically"
                    : pets.length === 1
                      ? "Meet our available companion"
                      : "No available pets to display yet"}
            </p>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes petFade {
          from {
            opacity: 0.35;
            transform: scale(1.02);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }
      `}</style>
    </section>
  );
}
