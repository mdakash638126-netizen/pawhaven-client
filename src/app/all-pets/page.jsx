
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
    MapPin,
    PawPrint,
    Heart,
    Search,
    SlidersHorizontal,
    RefreshCw,
    AlertCircle,
    X,
} from "lucide-react";
import Image from "next/image";

// ========================================
// API CONFIGURATION
// ========================================

const API_URL =
    process.env.NEXT_PUBLIC_API_URL || "http://localhost:5001";

// ========================================
// ALL PETS PAGE
// ========================================

const AllPetsPage = () => {
    const [pets, setPets] = useState([]);

    const [searchTerm, setSearchTerm] = useState("");
    const [species, setSpecies] = useState("all");
    const [sortBy, setSortBy] = useState("default");

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [retry, setRetry] = useState(0);

    // ========================================
    // FETCH PETS FROM BACKEND
    // ========================================

    useEffect(() => {
        const controller = new AbortController();

        const fetchPets = async () => {
            try {
                setLoading(true);
                setError("");

                const params = new URLSearchParams({
                    search: searchTerm.trim(),
                    species,
                    sort: sortBy,
                });

                const response = await fetch(
                    `${API_URL}/api/pets?${params.toString()}`,
                    {
                        method: "GET",
                        cache: "no-store",
                        signal: controller.signal,
                    }
                );

                if (!response.ok) {
                    throw new Error(`API Error: ${response.status}`);
                }

                const result = await response.json();

                if (!result.success) {
                    throw new Error(
                        result.message || "Failed to fetch pets"
                    );
                }

                setPets(result.data || []);

            } catch (err) {
                if (err.name === "AbortError") return;

                console.error("Fetch Pets Error:", err);

                setError(err.message || "Failed to load pets.");

            } finally {
                if (!controller.signal.aborted) {
                    setLoading(false);
                }
            }
        };

        // Small delay prevents a request on every keystroke
        const timer = setTimeout(fetchPets, 350);

        return () => {
            clearTimeout(timer);
            controller.abort();
        };

    }, [searchTerm, species, sortBy, retry]);

    // ========================================
    // CLEAR ALL FILTERS
    // ========================================

    const clearFilters = () => {
        setSearchTerm("");
        setSpecies("all");
        setSortBy("default");
    };

    const hasFilters =
        searchTerm.trim() !== "" ||
        species !== "all" ||
        sortBy !== "default";

    // ========================================
    // LOADING STATE
    // ========================================

    if (loading && pets.length === 0 && !error) {
        return (
            <main className="flex min-h-screen items-center justify-center bg-slate-950">
                <div className="text-center">
                    <div className="mx-auto h-14 w-14 animate-spin rounded-full border-4 border-slate-700 border-t-emerald-500" />

                    <p className="mt-5 text-lg font-medium text-slate-300">
                        Loading adorable pets...
                    </p>
                </div>
            </main>
        );
    }

    // ========================================
    // MAIN PAGE
    // ========================================

    return (
        <main className="min-h-screen bg-slate-950 px-4 py-12">

            {/* PAGE HEADER */}

            <section className="mx-auto mb-10 max-w-7xl">

                <div className="mb-4 flex items-center gap-3">
                    <PawPrint
                        size={34}
                        className="text-emerald-400"
                    />

                    <span className="text-sm font-bold uppercase tracking-[0.25em] text-emerald-400">
                        PawHaven Adoption Center
                    </span>
                </div>

                <h1 className="text-4xl font-extrabold text-white md:text-6xl">
                    Find Your{" "}
                    <span className="bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">
                        New Best Friend
                    </span>
                </h1>

                <p className="mt-4 max-w-2xl text-base leading-7 text-slate-400">
                    Browse our adorable pets and find the perfect
                    companion waiting for a loving home.
                </p>

            </section>

            {/* SEARCH AND FILTER SECTION */}

            <section className="mx-auto mb-12 max-w-7xl rounded-3xl border border-slate-800 bg-slate-900/60 p-5 shadow-xl md:p-8">

                <div className="mb-5 flex items-center gap-2">
                    <SlidersHorizontal
                        size={20}
                        className="text-emerald-400"
                    />

                    <h2 className="text-lg font-bold text-white">
                        Find Your Perfect Pet
                    </h2>
                </div>

                <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">

                    {/* SEARCH INPUT */}

                    <div className="relative">
                        <Search
                            size={20}
                            className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400"
                        />

                        <input
                            type="text"
                            value={searchTerm}
                            onChange={(e) =>
                                setSearchTerm(e.target.value)
                            }
                            placeholder="Search by name, breed, location..."
                            className="h-[68px] w-full rounded-2xl border border-slate-700 bg-slate-950 px-14 pr-12 text-white outline-none transition placeholder:text-slate-500 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20"
                        />

                        {searchTerm && (
                            <button
                                type="button"
                                onClick={() => setSearchTerm("")}
                                aria-label="Clear search"
                                className="absolute right-5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white"
                            >
                                <X size={19} />
                            </button>
                        )}
                    </div>

                    {/* SPECIES FILTER */}

                    <div className="relative">
                        <select
                            value={species}
                            onChange={(e) =>
                                setSpecies(e.target.value)
                            }
                            className="h-[68px] w-full cursor-pointer appearance-none rounded-2xl border border-slate-700 bg-slate-950 px-6 text-white outline-none transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20"
                        >
                            <option value="all">All Species</option>
                            <option value="Dog">Dogs</option>
                            <option value="Cat">Cats</option>
                            <option value="Bird">Birds</option>
                            <option value="Rabbit">Rabbits</option>
                            <option value="Hamster">Hamsters</option>
                        </select>
                    </div>

                    {/* SORT */}

                    <div>
                        <select
                            value={sortBy}
                            onChange={(e) =>
                                setSortBy(e.target.value)
                            }
                            className="h-[68px] w-full cursor-pointer appearance-none rounded-2xl border border-slate-700 bg-slate-950 px-6 text-white outline-none transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20"
                        >
                            <option value="default">
                                Sort: Default
                            </option>

                            <option value="name-asc">
                                Name: A to Z
                            </option>

                            <option value="name-desc">
                                Name: Z to A
                            </option>

                            <option value="fee-low">
                                Fee: Low to High
                            </option>

                            <option value="fee-high">
                                Fee: High to Low
                            </option>

                            <option value="newest">
                                Newest First
                            </option>

                            <option value="oldest">
                                Oldest First
                            </option>
                        </select>
                    </div>

                </div>

                {/* FILTER INFORMATION */}

                <div className="mt-5 flex flex-wrap items-center justify-between gap-3">

                    <p className="text-sm text-slate-400">
                        Search, filter and sort pets to find your
                        perfect companion.
                    </p>

                    {hasFilters && (
                        <button
                            onClick={clearFilters}
                            className="flex items-center gap-2 text-sm font-semibold text-emerald-400 transition hover:text-emerald-300"
                        >
                            <X size={16} />
                            Clear Filters
                        </button>
                    )}

                </div>

            </section>

            {/* RESULTS HEADER */}

            <section className="mx-auto mb-8 flex max-w-7xl flex-wrap items-center justify-between gap-4">

                <div>
                    <h2 className="text-2xl font-bold text-white">
                        Discover Our Pets
                    </h2>

                    <p className="mt-1 text-sm text-slate-400">
                        Find your perfect companion.
                    </p>
                </div>

                <div className="rounded-full border border-emerald-500/20 bg-emerald-500/10 px-5 py-2.5 text-sm font-bold text-emerald-400">
                    {pets.length} Pets Found
                </div>

            </section>

            {/* ERROR STATE */}

            {error && (
                <div className="mx-auto max-w-xl rounded-2xl border border-red-500/20 bg-red-500/10 p-8 text-center">

                    <AlertCircle
                        size={36}
                        className="mx-auto text-red-400"
                    />

                    <p className="mt-4 font-semibold text-red-400">
                        {error}
                    </p>

                    <button
                        onClick={() => setRetry((prev) => prev + 1)}
                        className="mt-5 inline-flex items-center gap-2 rounded-xl bg-red-500 px-5 py-3 font-bold text-white hover:bg-red-600"
                    >
                        <RefreshCw size={17} />
                        Try Again
                    </button>

                </div>
            )}

            {/* LOADING INDICATOR DURING FILTERING */}

            {loading && pets.length > 0 && (
                <div className="mx-auto mb-6 max-w-7xl text-sm font-medium text-emerald-400">
                    Updating results...
                </div>
            )}

            {/* EMPTY STATE */}

            {!loading && !error && pets.length === 0 && (
                <div className="mx-auto max-w-xl rounded-3xl border border-slate-800 bg-slate-900 p-12 text-center">

                    <PawPrint
                        size={50}
                        className="mx-auto text-slate-500"
                    />

                    <h3 className="mt-5 text-2xl font-bold text-white">
                        No Pets Found
                    </h3>

                    <p className="mt-3 text-slate-400">
                        We couldn't find any pets matching your search.
                        Try another keyword or change the filters.
                    </p>

                    <button
                        onClick={clearFilters}
                        className="mt-6 rounded-xl bg-emerald-600 px-6 py-3 font-bold text-white transition hover:bg-emerald-500"
                    >
                        Clear All Filters
                    </button>

                </div>
            )}

            {/* PET CARDS */}

            {!error && pets.length > 0 && (
                <section className="mx-auto grid max-w-7xl grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">

                    {pets.map((pet) => (
                        <article
                            key={pet._id}
                            className="group overflow-hidden rounded-3xl border border-slate-800 bg-slate-900 shadow-lg transition duration-300 hover:-translate-y-2 hover:border-emerald-500/40"
                        >

                            {/* PET IMAGE */}

                            <div className="relative h-64 overflow-hidden bg-slate-800">

                                <Image
                                    src={
                                        pet.image ||
                                        "https://placehold.co/600x400?text=Pet"
                                    }
                                    alt={pet.petName || "Pet"}
                                    width={600}
                                    height={400}
                                    className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
                                />

                                <div className="absolute left-4 top-4 rounded-full bg-slate-950/80 px-4 py-2 text-xs font-bold capitalize text-emerald-400 backdrop-blur">
                                    {pet.species}
                                </div>

                                <div className="absolute right-4 top-4 rounded-full bg-slate-950/80 p-3 backdrop-blur">
                                    <Heart
                                        size={19}
                                        className="fill-rose-500 text-rose-500"
                                    />
                                </div>

                                <span
                                    className={`absolute bottom-4 left-4 rounded-full px-4 py-2 text-xs font-bold capitalize ${
                                        pet.status === "available"
                                            ? "bg-emerald-500 text-white"
                                            : pet.status === "adopted"
                                            ? "bg-red-500 text-white"
                                            : "bg-yellow-500 text-slate-950"
                                    }`}
                                >
                                    {pet.status || "available"}
                                </span>

                            </div>

                            {/* PET INFORMATION */}

                            <div className="p-6">

                                <div className="flex items-start justify-between gap-3">

                                    <div>
                                        <h3 className="text-2xl font-bold text-white transition group-hover:text-emerald-400">
                                            {pet.petName}
                                        </h3>

                                        <p className="mt-1 text-sm text-slate-400">
                                            {pet.breed}
                                        </p>
                                    </div>

                                    <PawPrint
                                        size={25}
                                        className="shrink-0 text-emerald-400"
                                    />

                                </div>

                                {/* AGE AND GENDER */}

                                <div className="mt-5 flex flex-wrap gap-2">

                                    <span className="rounded-lg bg-slate-800 px-3 py-2 text-xs text-slate-300">
                                        Age: {pet.age}
                                    </span>

                                    <span className="rounded-lg bg-slate-800 px-3 py-2 text-xs capitalize text-slate-300">
                                        {pet.gender}
                                    </span>

                                </div>

                                {/* LOCATION */}

                                <div className="mt-5 flex items-center gap-2 text-sm text-slate-400">
                                    <MapPin
                                        size={17}
                                        className="text-emerald-400"
                                    />

                                    <span>
                                        {pet.location || "Location not specified"}
                                    </span>
                                </div>

                                {/* PRICE AND DETAILS */}

                                <div className="mt-6 flex items-center justify-between border-t border-slate-800 pt-5">

                                    <div>
                                        <p className="text-xs text-slate-500">
                                            Adoption Fee
                                        </p>

                                        <p className="mt-1 text-2xl font-extrabold text-emerald-400">
                                            ৳{pet.adoptionFee ?? 0}
                                        </p>
                                    </div>

                                    <Link
                                        href={`/pets/${pet._id}`}
                                        className="rounded-xl bg-emerald-600 px-5 py-3 text-sm font-bold text-white transition hover:bg-emerald-500"
                                    >
                                        View Details
                                    </Link>

                                </div>

                            </div>

                        </article>
                    ))}

                </section>
            )}

        </main>
    );
};

export default AllPetsPage;
