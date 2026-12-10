"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  MapPin,
  Heart,
  PawPrint,
  RefreshCw,
  Mars,
  Venus,
  Clock3,
} from "lucide-react";
import Image from "next/image";

const API_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:5001";

export default function FeaturedPets() {
  const [pets, setPets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchPets = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      const baseURL = API_URL.replace(/\/+$/, "");

      const response = await fetch(`${baseURL}/api/pets?sort=newest`, {
        method: "GET",
        cache: "no-store",
        credentials: "include",
      });

      if (!response.ok) {
        throw new Error(
          `API Error: ${response.status} ${response.statusText}`
        );
      }

      const result = await response.json();
      const rawList = Array.isArray(result)
        ? result
        : Array.isArray(result.data)
        ? result.data
        : null;

      if (!rawList) {
        throw new Error(result.message || "Invalid API response.");
      }

      const availablePets = rawList.filter(
        (pet) => (pet.status || "available").toLowerCase() === "available"
      );

      const featuredPets = availablePets.filter(
        (pet) => pet.featured === true
      );
      const nonFeaturedPets = availablePets.filter(
        (pet) => pet.featured !== true
      );

      const selectedPets = [...featuredPets, ...nonFeaturedPets];

      setPets(selectedPets.slice(0, 6));
    } catch (err) {
      console.error("Featured Pets API Error:", err);
      setError("Unable to load pets right now. Please try again.");
      setPets([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchPets();
  }, [fetchPets]);

  const formatFee = (fee) => {
    const amount = Number(fee);

    if (!Number.isFinite(amount)) {
      return "Contact for fee";
    }

    if (amount === 0) {
      return "Free Adoption";
    }

    return `$${amount.toLocaleString()}`;
  };

  if (loading) {
    return (
      <section className="bg-[#060A12] py-20 px-4 sm:px-6 lg:px-8 text-white">
        <div className="max-w-7xl mx-auto">
          <div className="mb-12">
            <div className="h-4 w-36 rounded-full bg-[#0B101B] animate-pulse" />
            <div className="mt-4 h-10 w-72 rounded-xl bg-[#0B101B] animate-pulse" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
            {Array.from({ length: 6 }).map((_, index) => (
              <div
                key={index}
                className="overflow-hidden rounded-3xl border border-slate-800/80 bg-[#0B101B] shadow-xl"
              >
                <div className="h-60 bg-[#0E1525] animate-pulse" />
                <div className="p-5 space-y-4">
                  <div className="h-5 w-2/3 rounded bg-[#0E1525] animate-pulse" />
                  <div className="h-4 w-1/2 rounded bg-[#0E1525] animate-pulse" />
                  <div className="h-10 w-full rounded-xl bg-[#0E1525] animate-pulse" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="bg-[#060A12] py-20 px-4 sm:px-6 lg:px-8 text-white">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12">
          <div>
            <div className="flex items-center gap-2 text-cyan-400 font-bold text-xs uppercase tracking-[0.22em] mb-2.5">
              <PawPrint size={16} />
              Find Your New Friend
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-white">
              Featured <span className="text-[#00D67D]">Pets</span>
            </h2>

            <p className="mt-3 max-w-xl text-sm sm:text-base text-slate-400 leading-relaxed">
              Meet adorable pets waiting for a loving family. Your new best
              friend might be right here.
            </p>

            <div className="mt-4 h-1 w-14 rounded-full bg-gradient-to-r from-[#00D67D] to-cyan-400" />
          </div>

          <Link
            href="/all-pets"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#00D67D] px-6 py-3.5 text-xs sm:text-sm font-extrabold uppercase tracking-wider text-slate-950 hover:bg-emerald-400 transition-all duration-300 group self-start md:self-auto"
          >
            Explore All Pets
            <ArrowRight
              size={17}
              className="group-hover:translate-x-1 transition-transform"
            />
          </Link>
        </div>

        {/* Error State */}
        {error && (
          <div className="rounded-3xl border border-rose-500/30 bg-[#0B101B] p-8 text-center">
            <PawPrint size={36} className="mx-auto text-rose-400" />
            <h3 className="mt-4 text-xl font-bold text-white">
              Something went wrong
            </h3>
            <p className="mt-2 text-sm text-slate-400">{error}</p>
            <button
              type="button"
              onClick={fetchPets}
              className="mt-5 inline-flex items-center gap-2 rounded-xl bg-[#00D67D] px-6 py-3 text-sm font-bold text-slate-950 hover:bg-emerald-400 transition cursor-pointer"
            >
              <RefreshCw size={16} />
              Try Again
            </button>
          </div>
        )}

        {/* Empty State */}
        {!error && pets.length === 0 && (
          <div className="rounded-3xl border border-slate-800/80 bg-[#0B101B] p-12 text-center">
            <PawPrint size={48} className="mx-auto text-emerald-400" />
            <h3 className="mt-5 text-2xl font-bold text-white">
              No Available Pets Yet
            </h3>
            <p className="mt-3 text-sm text-slate-400">
              New pets will appear here when they become available for adoption.
            </p>
            <Link
              href="/all-pets"
              className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#00D67D] px-6 py-3 text-sm font-bold text-slate-950 hover:bg-emerald-400 transition"
            >
              Browse Pets
              <ArrowRight size={17} />
            </Link>
          </div>
        )}

        {/* Pet Cards (6 Cards) */}
        {!error && pets.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
            {pets.map((pet) => {
              const petImage = pet.image || pet.imageUrl;

              return (
                <article
                  key={pet._id}
                  className="group overflow-hidden rounded-3xl border border-slate-800/80 bg-[#0B101B] shadow-xl hover:border-emerald-500/40 transition-all duration-300 flex flex-col justify-between"
                >
                  <div>
                    {/* Pet Image */}
                    <div className="relative h-60 overflow-hidden bg-[#0E1525]">
                      {petImage ? (
                        <Image
                          width={400}
                          height={400}
                          src={petImage}
                          alt={pet.petName || "Pet"}
                          loading="lazy"
                          className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                      ) : (
                        <div className="flex h-full items-center justify-center">
                          <PawPrint size={55} className="text-slate-700" />
                        </div>
                      )}

                      {/* Heart Badge */}
                      <div className="absolute left-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-[#060A12]/80 backdrop-blur">
                        <Heart
                          size={16}
                          className="fill-rose-500 text-rose-500"
                        />
                      </div>

                      {/* Available Badge */}
                      <div className="absolute right-4 top-4 rounded-full bg-emerald-500/20 border border-emerald-500/40 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-emerald-400 backdrop-blur">
                        Available
                      </div>
                    </div>

                    {/* Pet Information */}
                    <div className="p-5">
                      <h3 className="text-xl font-extrabold text-white">
                        {pet.petName || "Unnamed Pet"}
                      </h3>

                      <div className="mt-1.5 flex flex-wrap items-center gap-2 text-xs text-slate-400">
                        <span className="inline-flex items-center gap-1">
                          <Clock3 size={13} className="text-slate-500" />
                          {pet.age || "Age unknown"}
                        </span>
                        <span>•</span>
                        <span className="inline-flex items-center gap-1">
                          {pet.gender?.toLowerCase() === "female" ? (
                            <Venus size={13} className="text-slate-500" />
                          ) : (
                            <Mars size={13} className="text-slate-500" />
                          )}
                          {pet.gender || "Not specified"}
                        </span>
                      </div>

                      <div className="mt-2.5 flex items-center gap-1.5 text-xs text-slate-400">
                        <MapPin
                          size={14}
                          className="text-emerald-400 shrink-0"
                        />
                        <span className="truncate">
                          {pet.location || "Location unavailable"}
                        </span>
                      </div>

                      <p className="mt-3 text-sm font-extrabold text-emerald-400">
                        {formatFee(pet.adoptionFee)}{" "}
                        <span className="font-semibold text-emerald-400/90">
                          adoption fee
                        </span>
                      </p>
                    </div>
                  </div>

                  {/* Two Buttons: View Details + Adopt Now */}
                  <div className="px-5 pb-5 pt-1 grid grid-cols-2 gap-3">
                    <Link
                      href={`/pets/${pet._id}`}
                      className="flex items-center justify-center rounded-xl border border-slate-800 bg-[#0E1525] hover:border-slate-700 py-2.5 text-xs font-extrabold uppercase tracking-wider text-slate-200 transition"
                    >
                      VIEW DETAILS
                    </Link>

                    <Link
                      href={`/pets/${pet._id}`}
                      className="flex items-center justify-center rounded-xl bg-[#00D67D] hover:bg-emerald-400 py-2.5 text-xs font-extrabold uppercase tracking-wider text-slate-950 transition"
                    >
                      ADOPT NOW
                    </Link>
                  </div>
                 
                </article>
                
              );
            })}

            


          </div>
        )}
      </div>
    </section>
  );
}