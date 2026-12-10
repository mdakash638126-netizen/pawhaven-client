"use client";

import { Suspense, useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import toast from "react-hot-toast";
import {
  ArrowLeft,
  MapPin,
  PawPrint,
  Calendar,
  ShieldCheck,
  Activity,
  Syringe,
  Mail,
  Send,
  AlertCircle,
  RefreshCw,
} from "lucide-react";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5001";

function PetDetailsContent({ user = null }) {
  const { id } = useParams();
  const router = useRouter();

  const [pet, setPet] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [userName, setUserName] = useState(user?.displayName || "");
  const [userEmail, setUserEmail] = useState(user?.email || "");
  const [pickupDate, setPickupDate] = useState("");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (user?.displayName) setUserName(user.displayName);
    if (user?.email) setUserEmail(user.email);
  }, [user]);

  useEffect(() => {
    if (!id) return;
    const controller = new AbortController();

    const fetchPetDetails = async () => {
      try {
        setLoading(true);
        setError("");

        const res = await fetch(`${API_URL}/api/pets/${id}`, {
          method: "GET",
          cache: "no-store",
          credentials: "include",
          signal: controller.signal,
        });

        const result = await res.json();
        const petData = result.data || result;

        if (!res.ok || !petData?._id) {
          throw new Error(result.message || "Failed to fetch pet details");
        }

        setPet(petData);
      } catch (err) {
        if (err.name === "AbortError") return;
        setError(err.message || "Could not load pet details");
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    };

    fetchPetDetails();
    return () => controller.abort();
  }, [id]);

  if (loading) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#070B12] text-white">
        <div className="text-center">
          <div className="mx-auto h-14 w-14 animate-spin rounded-full border-4 border-slate-800 border-t-emerald-500" />
          <p className="mt-5 text-base font-medium text-slate-300">
            Loading pet details...
          </p>
        </div>
      </main>
    );
  }

  if (error || !pet) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#070B12] px-4 text-white">
        <div className="w-full max-w-md rounded-3xl border border-slate-800/90 bg-[#0B101B] p-10 text-center shadow-2xl">
          <AlertCircle size={48} className="mx-auto text-rose-400" />
          <h2 className="mt-5 text-2xl font-bold">Pet Not Found</h2>
          <p className="mt-3 text-sm text-slate-400">
            {error || "Sorry, we couldn't find this pet."}
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="inline-flex items-center gap-2 rounded-xl bg-emerald-500 px-5 py-3 text-sm font-bold text-slate-950 hover:bg-emerald-400 transition cursor-pointer"
            >
              <RefreshCw size={16} />
              Try Again
            </button>
            <Link
              href="/pets"
              className="rounded-xl border border-slate-800 bg-[#070B12] px-5 py-3 text-sm font-semibold text-white hover:bg-slate-900 transition"
            >
              All Pets
            </Link>
          </div>
        </div>
      </main>
    );
  }

  const isOwner = Boolean(user?.email && pet.ownerEmail && user.email === pet.ownerEmail);
  const isAdopted = pet.status === "adopted";
  const canAdopt = !isOwner && !isAdopted;

  const handleAdoptionSubmit = async (e) => {
    e.preventDefault();

    if (!user?.email) {
      toast.error("Please login first to submit an adoption request.");
      router.push("/login");
      return;
    }

    if (isOwner) {
      toast.error("Pet owners are not allowed to submit adoption requests for their own pet.");
      return;
    }

    if (isAdopted) {
      toast.error("This pet has already been adopted.");
      return;
    }

    try {
      setSubmitting(true);
      const res = await fetch(`${API_URL}/api/requests`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({
          petId: pet._id,
          petName: pet.petName,
          userName: userName || user.displayName || "Adopter",
          userEmail: user.email,
          pickupDate,
          message,
          status: "pending",
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.message || "Failed to submit adoption request");
      }

      toast.success("Adoption request submitted successfully!");
      setPickupDate("");
      setMessage("");
      router.push("/dashboard/my-requests");
    } catch (err) {
      toast.error(err.message || "Something went wrong");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main className="min-h-screen bg-[#070B12] text-white px-5 lg:px-8 py-10">
      <div className="mx-auto max-w-7xl">
        <Link
          href="/pets"
          className="mb-8 inline-flex items-center gap-2 rounded-xl border border-slate-800/90 bg-[#0B101B] px-5 py-2.5 text-sm font-semibold text-slate-300 hover:border-emerald-500/50 hover:text-emerald-400 transition"
        >
          <ArrowLeft size={17} />
          Back to All Pets
        </Link>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 items-start">
          {/* LEFT COLUMN */}
          <div className="lg:col-span-7 space-y-6">
            <div className="relative overflow-hidden rounded-3xl border border-slate-800/90 bg-[#0B101B] shadow-2xl">
              <img
                src={pet.image || pet.imageUrl || "https://placehold.co/900x550?text=Pet"}
                alt={pet.petName || "Pet"}
                className="h-[340px] sm:h-[440px] w-full object-cover"
              />

              <span className="absolute left-5 bottom-5 rounded-lg bg-emerald-500 px-3.5 py-1.5 text-xs font-extrabold uppercase tracking-wider text-slate-950 shadow">
                {pet.species || "PET"}
              </span>

              <span
                className={`absolute right-5 top-5 rounded-full px-4 py-1.5 text-xs font-bold uppercase tracking-wider shadow ${
                  isAdopted
                    ? "bg-rose-500 text-white"
                    : "bg-emerald-500 text-slate-950"
                }`}
              >
                {pet.status || "available"}
              </span>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 rounded-3xl border border-slate-800/90 bg-[#0B101B] p-6">
              <div>
                <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
                  {pet.petName}
                </h1>
                <p className="mt-1 text-sm text-slate-400">
                  Verified companion profile • Ready for home transition
                </p>
              </div>

              <div className="rounded-2xl border border-slate-800 bg-[#070B12] px-5 py-3 text-right">
                <span className="text-xl sm:text-2xl font-extrabold text-emerald-400">
                  ${pet.adoptionFee ?? 0}
                </span>
                <span className="ml-2 text-[11px] font-bold uppercase tracking-widest text-slate-400">
                  Adoption Fee
                </span>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="flex items-center gap-4 rounded-2xl border border-slate-800/90 bg-[#0B101B] p-5">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#070B12] border border-slate-800 text-emerald-400">
                  <PawPrint size={20} />
                </div>
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-widest text-slate-400">
                    Breed
                  </p>
                  <p className="mt-0.5 text-base font-bold text-white">
                    {pet.breed || "Mixed Breed"}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4 rounded-2xl border border-slate-800/90 bg-[#0B101B] p-5">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#070B12] border border-slate-800 text-emerald-400">
                  <Calendar size={20} />
                </div>
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-widest text-slate-400">
                    Age
                  </p>
                  <p className="mt-0.5 text-base font-bold text-white">
                    {pet.age || "Not specified"}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4 rounded-2xl border border-slate-800/90 bg-[#0B101B] p-5">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#070B12] border border-slate-800 text-emerald-400">
                  <ShieldCheck size={20} />
                </div>
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-widest text-slate-400">
                    Gender
                  </p>
                  <p className="mt-0.5 text-base font-bold capitalize text-white">
                    {pet.gender || "Not specified"}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4 rounded-2xl border border-slate-800/90 bg-[#0B101B] p-5">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#070B12] border border-slate-800 text-emerald-400">
                  <Activity size={20} />
                </div>
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-widest text-slate-400">
                    Health Status
                  </p>
                  <p className="mt-0.5 text-base font-bold text-white">
                    {pet.healthStatus || "Healthy"}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4 rounded-2xl border border-slate-800/90 bg-[#0B101B] p-5">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#070B12] border border-slate-800 text-emerald-400">
                  <Syringe size={20} />
                </div>
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-widest text-slate-400">
                    Vaccination Status
                  </p>
                  <p className="mt-0.5 text-base font-bold text-white">
                    {pet.vaccinationStatus || "Up to date"}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4 rounded-2xl border border-slate-800/90 bg-[#0B101B] p-5">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#070B12] border border-slate-800 text-emerald-400">
                  <MapPin size={20} />
                </div>
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-widest text-slate-400">
                    Location
                  </p>
                  <p className="mt-0.5 text-base font-bold text-white">
                    {pet.location || "Bangladesh"}
                  </p>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-4 rounded-2xl border border-slate-800/90 bg-[#0B101B] p-5">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#070B12] border border-slate-800 text-emerald-400">
                <Mail size={20} />
              </div>
              <div className="min-w-0">
                <p className="text-[11px] font-bold uppercase tracking-widest text-slate-400">
                  Owner / Custodian Email
                </p>
                <p className="mt-0.5 text-base font-bold text-white truncate">
                  {pet.ownerEmail || "Verified Shelter"}
                </p>
              </div>
            </div>

            <div className="rounded-3xl border border-slate-800/90 bg-[#0B101B] p-6 space-y-3">
              <h2 className="text-xs font-bold uppercase tracking-widest text-emerald-400">
                About {pet.petName}
              </h2>
              <div className="rounded-2xl border border-slate-800/80 bg-[#070B12] p-4 text-sm leading-relaxed text-slate-300 whitespace-pre-line">
                {pet.description || "No description provided for this pet."}
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: ADOPTION REQUEST FORM */}
          <div className="lg:col-span-5 rounded-3xl border border-slate-800/90 bg-[#0B101B] p-6 sm:p-8 shadow-2xl lg:sticky lg:top-24">
            <h2 className="text-2xl font-extrabold tracking-tight text-white">
              Initialize <span className="text-emerald-400">Adoption</span> Request
            </h2>
            <p className="mt-1.5 text-xs text-slate-400">
              Fill out the details below to send an adoption request to the pet owner.
            </p>

            <form onSubmit={handleAdoptionSubmit} className="mt-6 space-y-4">
              <div>
                <label className="block text-[11px] font-bold uppercase tracking-widest text-slate-400 mb-1.5">
                  Pet Name
                </label>
                <input
                  type="text"
                  value={pet.petName || ""}
                  readOnly
                  className="w-full rounded-xl border border-slate-800 bg-[#070B12] px-4 py-3 text-sm font-semibold text-slate-300 cursor-not-allowed"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold uppercase tracking-widest text-slate-400 mb-1.5">
                  Your Name
                </label>
                <input
                  type="text"
                  value={user?.displayName || userName || "Guest User"}
                  readOnly
                  className="w-full rounded-xl border border-slate-800 bg-[#070B12] px-4 py-3 text-sm text-slate-300 cursor-not-allowed"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold uppercase tracking-widest text-slate-400 mb-1.5">
                  Your Email
                </label>
                <input
                  type="email"
                  value={user?.email || userEmail || "Login required"}
                  readOnly
                  className="w-full rounded-xl border border-slate-800 bg-[#070B12] px-4 py-3 text-sm text-slate-300 cursor-not-allowed"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold uppercase tracking-widest text-slate-400 mb-1.5">
                  Pickup Date
                </label>
                <input
                  type="date"
                  value={pickupDate}
                  onChange={(e) => setPickupDate(e.target.value)}
                  required
                  disabled={!canAdopt || submitting}
                  className="w-full rounded-xl border border-slate-800 bg-[#070B12] px-4 py-3 text-sm text-white focus:border-emerald-500 focus:outline-none disabled:opacity-50"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold uppercase tracking-widest text-slate-400 mb-1.5">
                  Message
                </label>
                <textarea
                  rows="4"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  required
                  disabled={!canAdopt || submitting}
                  placeholder="Share your home environment, experience with pets, and why you'd love to adopt..."
                  className="w-full rounded-xl border border-slate-800 bg-[#070B12] px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-emerald-500 focus:outline-none disabled:opacity-50"
                />
              </div>

              {isOwner && (
                <p className="rounded-xl border border-amber-500/30 bg-amber-500/10 p-3 text-xs font-medium text-amber-300">
                  You are the owner of this listing, so you cannot submit an adoption request for it.
                </p>
              )}

              {isAdopted && (
                <p className="rounded-xl border border-rose-500/30 bg-rose-500/10 p-3 text-xs font-medium text-rose-300">
                  This pet has already been adopted and is no longer accepting requests.
                </p>
              )}

              <button
                type="submit"
                disabled={!canAdopt || submitting}
                className="mt-2 flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 px-6 py-3.5 text-sm font-extrabold uppercase tracking-wider text-slate-950 transition disabled:cursor-not-allowed disabled:bg-slate-800 disabled:text-slate-500 cursor-pointer"
              >
                <Send size={16} />
                {isOwner
                  ? "Owner Cannot Request"
                  : isAdopted
                  ? "Already Adopted"
                  : submitting
                  ? "Submitting Request..."
                  : "Adopt Now"}
              </button>
            </form>
          </div>
        </div>
      </div>
    </main>
  );
}

export default function PetDetailsPage(props) {
  return (
    <Suspense
      fallback={
        <main className="flex min-h-screen items-center justify-center bg-[#070B12] text-white">
          <div className="mx-auto h-14 w-14 animate-spin rounded-full border-4 border-slate-800 border-t-emerald-500" />
        </main>
      }
    >
      <PetDetailsContent {...props} />
    </Suspense>
  );
}