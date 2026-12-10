"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { PlusCircle } from "lucide-react";
import { authClient } from "@/lib/auth-client";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5001";

export default function AddPetPage() {
  const router = useRouter();
  const { data: session } = authClient.useSession();
  const user = session?.user;

  const [submitting, setSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    petName: "",
    species: "Dog",
    breed: "",
    age: "",
    gender: "Male",
    image: "",
    healthStatus: "Healthy",
    vaccinationStatus: "Fully Vaccinated",
    location: "",
    adoptionFee: "",
    description: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setSubmitting(true);
      const payload = {
        ...formData,
        imageUrl: formData.image,
        adoptionFee: Number(formData.adoptionFee) || 0,
        ownerEmail: user?.email,
        ownerName: user?.name || "Pet Owner",
        status: "available",
      };

      const res = await fetch(`${API_URL}/api/pets`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify(payload),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.message || "Failed to add pet listing");
      }

      toast.success("Pet added successfully!");
      router.push("/dashboard/my-listings");
    } catch (err) {
      toast.error(err.message || "Something went wrong");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="rounded-3xl border border-white/15 bg-[#080C14] p-6 sm:p-8 shadow-2xl">
      <div className="mb-6">
        <h1 className="text-2xl sm:text-3xl font-extrabold text-white flex items-center gap-2.5">
          <PlusCircle className="text-[#F4A261]" />
          Add a New Pet
        </h1>
        <p className="mt-1 text-sm text-white/65">
          Provide accurate details to help this companion find a loving home.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {/* 1. Pet Name */}
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-white/70 mb-1.5">
            Pet Name
          </label>
          <input
            type="text"
            name="petName"
            value={formData.petName}
            onChange={handleChange}
            required
            placeholder="e.g., Bella"
            className="w-full rounded-xl border border-white/15 bg-[#123B2B] px-4 py-3 text-sm text-white placeholder:text-white/40 focus:border-[#F4A261] focus:outline-none"
          />
        </div>

        {/* 2. Species */}
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-white/70 mb-1.5">
            Species
          </label>
          <select
            name="species"
            value={formData.species}
            onChange={handleChange}
            className="w-full rounded-xl border border-white/15 bg-[#123B2B] px-4 py-3 text-sm text-white focus:border-[#F4A261] focus:outline-none"
          >
            <option value="Dog">Dog</option>
            <option value="Cat">Cat</option>
            <option value="Bird">Bird</option>
            <option value="Rabbit">Rabbit</option>
            <option value="Hamster">Hamster</option>
          </select>
        </div>

        {/* 3. Breed */}
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-white/70 mb-1.5">
            Breed
          </label>
          <input
            type="text"
            name="breed"
            value={formData.breed}
            onChange={handleChange}
            required
            placeholder="e.g., Persian Cat"
            className="w-full rounded-xl border border-white/15 bg-[#123B2B] px-4 py-3 text-sm text-white placeholder:text-white/40 focus:border-[#F4A261] focus:outline-none"
          />
        </div>

        {/* 4. Age */}
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-white/70 mb-1.5">
            Age
          </label>
          <input
            type="text"
            name="age"
            value={formData.age}
            onChange={handleChange}
            required
            placeholder="e.g., 8 Months"
            className="w-full rounded-xl border border-white/15 bg-[#123B2B] px-4 py-3 text-sm text-white placeholder:text-white/40 focus:border-[#F4A261] focus:outline-none"
          />
        </div>

        {/* 5. Gender */}
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-white/70 mb-1.5">
            Gender
          </label>
          <select
            name="gender"
            value={formData.gender}
            onChange={handleChange}
            className="w-full rounded-xl border border-white/15 bg-[#123B2B] px-4 py-3 text-sm text-white focus:border-[#F4A261] focus:outline-none"
          >
            <option value="Male">Male</option>
            <option value="Female">Female</option>
          </select>
        </div>

        {/* 6. Image URL */}
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-white/70 mb-1.5">
            Image URL (imgbb / postimage)
          </label>
          <input
            type="url"
            name="image"
            value={formData.image}
            onChange={handleChange}
            required
            placeholder="https://i.ibb.co/..."
            className="w-full rounded-xl border border-white/15 bg-[#123B2B] px-4 py-3 text-sm text-white placeholder:text-white/40 focus:border-[#F4A261] focus:outline-none"
          />
        </div>

        {/* 7. Health Status */}
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-white/70 mb-1.5">
            Health Status
          </label>
          <input
            type="text"
            name="healthStatus"
            value={formData.healthStatus}
            onChange={handleChange}
            required
            placeholder="e.g., Healthy & Active"
            className="w-full rounded-xl border border-white/15 bg-[#123B2B] px-4 py-3 text-sm text-white placeholder:text-white/40 focus:border-[#F4A261] focus:outline-none"
          />
        </div>

        {/* 8. Vaccination Status */}
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-white/70 mb-1.5">
            Vaccination Status
          </label>
          <select
            name="vaccinationStatus"
            value={formData.vaccinationStatus}
            onChange={handleChange}
            className="w-full rounded-xl border border-white/15 bg-[#123B2B] px-4 py-3 text-sm text-white focus:border-[#F4A261] focus:outline-none"
          >
            <option value="Fully Vaccinated">Fully Vaccinated</option>
            <option value="Partially Vaccinated">Partially Vaccinated</option>
            <option value="Not Vaccinated">Not Vaccinated</option>
          </select>
        </div>

        {/* 9. Location */}
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-white/70 mb-1.5">
            Location
          </label>
          <input
            type="text"
            name="location"
            value={formData.location}
            onChange={handleChange}
            required
            placeholder="e.g., Dhanmondi, Dhaka"
            className="w-full rounded-xl border border-white/15 bg-[#123B2B] px-4 py-3 text-sm text-white placeholder:text-white/40 focus:border-[#F4A261] focus:outline-none"
          />
        </div>

        {/* 10. Adoption Fee */}
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-white/70 mb-1.5">
            Adoption Fee ($)
          </label>
          <input
            type="number"
            min="0"
            name="adoptionFee"
            value={formData.adoptionFee}
            onChange={handleChange}
            required
            placeholder="0 for Free"
            className="w-full rounded-xl border border-white/15 bg-[#123B2B] px-4 py-3 text-sm text-white placeholder:text-white/40 focus:border-[#F4A261] focus:outline-none"
          />
        </div>

        {/* 11. Owner Email (Auto-filled Read Only) */}
        <div className="md:col-span-2">
          <label className="block text-xs font-bold uppercase tracking-wider text-white/70 mb-1.5">
            Owner Email (Auto-filled Read Only)
          </label>
          <input
            type="email"
            value={user?.email || ""}
            readOnly
            className="w-full rounded-xl border border-white/10 bg-[#123B2B]/60 px-4 py-3 text-sm text-white/65 cursor-not-allowed"
          />
        </div>

        {/* 12. Description */}
        <div className="md:col-span-2">
          <label className="block text-xs font-bold uppercase tracking-wider text-white/70 mb-1.5">
            Description
          </label>
          <textarea
            rows="4"
            name="description"
            value={formData.description}
            onChange={handleChange}
            required
            placeholder="Describe temperament, favorite food, and ideal home environment..."
            className="w-full rounded-xl border border-white/15 bg-[#123B2B] px-4 py-3 text-sm text-white placeholder:text-white/40 focus:border-[#F4A261] focus:outline-none"
          />
        </div>

        <div className="md:col-span-2 pt-2">
          <button
            type="submit"
            disabled={submitting}
            className="w-full rounded-xl bg-[#F4A261] hover:bg-[#e8914d] py-3.5 text-sm font-extrabold uppercase tracking-wider text-[#123B2B] transition disabled:opacity-60 cursor-pointer shadow-lg"
          >
            {submitting ? "Adding Pet..." : "Publish Pet Listing"}
          </button>
        </div>
      </form>
    </div>
  );
}