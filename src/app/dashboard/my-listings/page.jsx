
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import toast from "react-hot-toast";
import {
  ClipboardList,
  PlusCircle,
  Eye,
  Pencil,
  Trash2,
  Inbox,
  Check,
  X,
  AlertTriangle,
} from "lucide-react";
import { authClient } from "@/lib/auth-client";

// ========================================
// MY LISTINGS PAGE
// ========================================

export default function MyListingsPage() {
  const { data: session, isPending } = authClient.useSession();
  const user = session?.user;

  const [pets, setPets] = useState([]);
  const [loading, setLoading] = useState(true);

  // Requests Modal State
  const [requestsPet, setRequestsPet] = useState(null);
  const [requestsList, setRequestsList] = useState([]);
  const [loadingRequests, setLoadingRequests] = useState(false);
  const [actionLoadingId, setActionLoadingId] = useState("");

  // Edit Modal State
  const [editingPet, setEditingPet] = useState(null);
  const [savingEdit, setSavingEdit] = useState(false);

  // Delete Confirmation Modal State
  const [deletingPet, setDeletingPet] = useState(null);
  const [deleting, setDeleting] = useState(false);

  // ========================================
  // 1. FETCH MY PET LISTINGS
  // ========================================

  const fetchMyListings = async () => {
    try {
      setLoading(true);

      const res = await fetch(
        "/api/backend/api/pets/my-listings",
        {
          method: "GET",
          cache: "no-store",
        }
      );

      const result = await res.json();

      if (!res.ok) {
        throw new Error(result.message || "Failed to load pet listings.");
      }

      const list = Array.isArray(result)
        ? result
        : Array.isArray(result.data)
        ? result.data
        : [];

      setPets(list);
    } catch (error) {
      console.error("Fetch My Listings Error:", error);
      toast.error(error.message || "Failed to load your listings.");
      setPets([]);
    } finally {
      setLoading(false);
    }
  };

  // Load listings after authentication
  useEffect(() => {
    if (!isPending && user?.id) {
      fetchMyListings();
    } else if (!isPending && !user) {
      setPets([]);
      setLoading(false);
    }
  }, [isPending, user?.id]);

  // ========================================
  // 2. DASHBOARD STATISTICS
  // ========================================

  const totalListings = pets.length;

  const availableCount = pets.filter(
    (pet) => pet.status !== "adopted"
  ).length;

  const adoptedCount = pets.filter(
    (pet) => pet.status === "adopted"
  ).length;

  // ========================================
  // 3. FETCH ADOPTION REQUESTS
  // ========================================

  const handleOpenRequests = async (pet) => {
    setRequestsPet(pet);
    setRequestsList([]);

    try {
      setLoadingRequests(true);

      const res = await fetch(
        `/api/backend/api/requests?petId=${encodeURIComponent(pet._id)}`,
        {
          method: "GET",
          cache: "no-store",
        }
      );

      const result = await res.json();

      if (!res.ok) {
        throw new Error(
          result.message || "Could not load adoption requests."
        );
      }

      const data = Array.isArray(result)
        ? result
        : Array.isArray(result.data)
        ? result.data
        : [];

      setRequestsList(data);
    } catch (error) {
      console.error("Fetch Requests Error:", error);
      toast.error(error.message || "Could not load adoption requests.");
    } finally {
      setLoadingRequests(false);
    }
  };

  // ========================================
  // 4. APPROVE ADOPTION REQUEST
  // ========================================

  const handleApproveRequest = async (reqItem) => {
    if (!requestsPet?._id) return;

    try {
      setActionLoadingId(reqItem._id);

      const res = await fetch(
        `/api/backend/api/requests/${reqItem._id}/approve`,
        {
          method: "PATCH",
        }
      );

      const data = await res.json();

      if (!res.ok) {
        throw new Error(
          data.message || "Failed to approve request."
        );
      }

      toast.success(
        "Adoption request approved! Pet marked as adopted."
      );

      // Update request statuses
      setRequestsList((prev) =>
        prev.map((request) => {
          if (request._id === reqItem._id) {
            return { ...request, status: "approved" };
          }

          if (request.status === "pending") {
            return { ...request, status: "rejected" };
          }

          return request;
        })
      );

      // Update pet status
      setPets((prev) =>
        prev.map((pet) =>
          pet._id === requestsPet._id
            ? { ...pet, status: "adopted" }
            : pet
        )
      );

      setRequestsPet((prev) =>
        prev ? { ...prev, status: "adopted" } : null
      );
    } catch (error) {
      console.error("Approve Request Error:", error);
      toast.error(error.message || "Approve failed.");
    } finally {
      setActionLoadingId("");
    }
  };

  // ========================================
  // 5. REJECT ADOPTION REQUEST
  // ========================================

  const handleRejectRequest = async (reqItem) => {
    try {
      setActionLoadingId(reqItem._id);

      const res = await fetch(
        `/api/backend/api/requests/${reqItem._id}/reject`,
        {
          method: "PATCH",
        }
      );

      const data = await res.json();

      if (!res.ok) {
        throw new Error(
          data.message || "Failed to reject request."
        );
      }

      toast.success("Adoption request rejected.");

      setRequestsList((prev) =>
        prev.map((request) =>
          request._id === reqItem._id
            ? { ...request, status: "rejected" }
            : request
        )
      );
    } catch (error) {
      console.error("Reject Request Error:", error);
      toast.error(error.message || "Reject failed.");
    } finally {
      setActionLoadingId("");
    }
  };

  // ========================================
  // 6. UPDATE PET LISTING
  // ========================================

  const handleUpdatePet = async (e) => {
    e.preventDefault();

    if (!editingPet?._id) return;

    try {
      setSavingEdit(true);

      const payload = {
        petName: editingPet.petName,
        species: editingPet.species,
        breed: editingPet.breed,
        age: editingPet.age,
        gender: editingPet.gender,
        image: editingPet.image || editingPet.imageUrl,
        imageUrl: editingPet.image || editingPet.imageUrl,
        healthStatus: editingPet.healthStatus,
        vaccinationStatus: editingPet.vaccinationStatus,
        location: editingPet.location,
        adoptionFee: Number(editingPet.adoptionFee) || 0,
        description: editingPet.description,
      };

      const res = await fetch(
        `/api/backend/api/pets/${editingPet._id}`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(payload),
        }
      );

      const data = await res.json();

      if (!res.ok) {
        throw new Error(
          data.message || "Failed to update pet."
        );
      }

      toast.success("Pet listing updated!");

      setPets((prev) =>
        prev.map((item) =>
          item._id === editingPet._id
            ? { ...item, ...payload }
            : item
        )
      );

      setEditingPet(null);
    } catch (error) {
      console.error("Update Pet Error:", error);
      toast.error(error.message || "Update failed.");
    } finally {
      setSavingEdit(false);
    }
  };

  // ========================================
  // 7. DELETE PET LISTING
  // ========================================

  const handleConfirmDelete = async () => {
    if (!deletingPet?._id) return;

    try {
      setDeleting(true);

      const res = await fetch(
        `/api/backend/api/pets/${deletingPet._id}`,
        {
          method: "DELETE",
        }
      );

      const data = await res.json();

      if (!res.ok) {
        throw new Error(
          data.message || "Failed to delete pet."
        );
      }

      toast.success("Pet listing deleted.");

      setPets((prev) =>
        prev.filter(
          (item) => item._id !== deletingPet._id
        )
      );

      setDeletingPet(null);
    } catch (error) {
      console.error("Delete Pet Error:", error);
      toast.error(error.message || "Delete failed.");
    } finally {
      setDeleting(false);
    }
  };

  // ========================================
  // 8. LOADING SCREEN
  // ========================================

  if (loading || isPending) {
    return (
      <div className="flex min-h-[55vh] items-center justify-center">
        <div className="text-center">
          <div className="mx-auto h-12 w-12 animate-spin rounded-full border-4 border-white/15 border-t-[#F4A261]" />

          <p className="mt-4 text-sm text-white/70">
            Loading your pet listings...
          </p>
        </div>
      </div>
    );
  }

  // ========================================
  // 9. MAIN UI
  // ========================================

  return (
    <div className="space-y-7">

      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white flex items-center gap-2.5">
            <ClipboardList className="text-[#F4A261]" />
            My Listings
          </h1>

          <p className="mt-1 text-sm text-white/65">
            Manage your pet listings, edit details, and review adoption requests.
          </p>
        </div>

        <Link
          href="/dashboard/add-pet"
          className="inline-flex items-center gap-2 rounded-xl bg-[#F4A261] hover:bg-[#e8914d] px-5 py-3 text-sm font-bold text-[#123B2B] transition shadow-md"
        >
          <PlusCircle size={18} />
          Add New Pet
        </Link>
      </div>

      {/* Stats Row */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">

        <div className="rounded-2xl border border-white/15 bg-[#080C14]p-5">
          <p className="text-xs font-bold uppercase tracking-wider text-white/60">
            Total Listings
          </p>

          <p className="mt-2 text-3xl font-extrabold text-white">
            {totalListings}
          </p>
        </div>

        <div className="rounded-2xl border border-white/15 bg-[#080C14] p-5">
          <p className="text-xs font-bold uppercase tracking-wider text-white/60">
            Available
          </p>

          <p className="mt-2 text-3xl font-extrabold text-emerald-400">
            {availableCount}
          </p>
        </div>

        <div className="rounded-2xl border border-white/15 bg-[#080C14] p-5">
          <p className="text-xs font-bold uppercase tracking-wider text-white/60">
            Adopted
          </p>

          <p className="mt-2 text-3xl font-extrabold text-[#F4A261]">
            {adoptedCount}
          </p>
        </div>

      </div>

      {/* Listings Grid */}
      {pets.length === 0 ? (

        <div className="rounded-3xl border border-white/15 bg-[#080C14] p-12 text-center space-y-4">

          <p className="text-lg font-bold text-white">
            No pet listings found
          </p>

          <p className="text-sm text-white/65 max-w-md mx-auto">
            You haven&apos;t added any pets for adoption yet. Click below to create your first listing.
          </p>

          <Link
            href="/dashboard/add-pet"
            className="inline-flex items-center gap-2 rounded-xl bg-[#F4A261] hover:bg-[#e8914d] px-6 py-3 text-sm font-bold text-[#123B2B] transition"
          >
            <PlusCircle size={18} />
            Add Pet Now
          </Link>

        </div>

      ) : (

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">

          {pets.map((pet) => {
            const isAdopted = pet.status === "adopted";

            return (
              <div
                key={pet._id}
                className="rounded-3xl border border-white/15 bg-[#080C14] overflow-hidden shadow-xl flex flex-col justify-between"
              >

                <div>
                  <div className="relative h-52 w-full bg-[#080C14]">

                    <img
                      src={
                        pet.image ||
                        pet.imageUrl ||
                        "https://placehold.co/600x400?text=Pet"
                      }
                      alt={pet.petName || "Pet"}
                      className="h-full w-full object-cover"
                    />

                    <span
                      className={`absolute top-3.5 right-3.5 rounded-full px-3 py-1 text-xs font-bold uppercase ${
                        isAdopted
                          ? "bg-rose-500 text-white"
                          : "bg-emerald-500 text-slate-950"
                      }`}
                    >
                      {pet.status || "available"}
                    </span>

                  </div>

                  <div className="p-5 space-y-2">

                    <div className="flex items-center justify-between gap-2">

                      <h2 className="text-xl font-bold text-white truncate">
                        {pet.petName}
                      </h2>

                      <span className="text-lg font-extrabold text-[#F4A261]">
                        ${pet.adoptionFee ?? 0}
                      </span>

                    </div>

                    <p className="text-xs text-white/65">
                      {pet.species} • {pet.breed} • {pet.location}
                    </p>

                  </div>
                </div>

                {/* Action Buttons */}
                <div className="px-5 pb-5 pt-2 flex flex-wrap gap-2">

                  <button
                    type="button"
                    onClick={() => handleOpenRequests(pet)}
                    className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#F4A261] hover:bg-[#e8914d] px-3 py-2 text-xs font-bold text-[#123B2B] transition cursor-pointer"
                  >
                    <Inbox size={15} />
                    Requests
                  </button>

                  <button
                    type="button"
                    onClick={() => setEditingPet({ ...pet })}
                    disabled={isAdopted}
                    className="inline-flex items-center justify-center gap-1 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 px-3 py-2 text-xs font-semibold text-white transition cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
                  >
                    <Pencil size={14} />
                    Edit
                  </button>

                  <Link
                    href={`/pets/${pet._id}`}
                    className="inline-flex items-center justify-center gap-1 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 px-3 py-2 text-xs font-semibold text-white transition"
                  >
                    <Eye size={14} />
                    View
                  </Link>

                  <button
                    type="button"
                    onClick={() => setDeletingPet(pet)}
                    className="inline-flex items-center justify-center gap-1 rounded-xl bg-rose-500/15 hover:bg-rose-500/25 border border-rose-500/30 px-3 py-2 text-xs font-semibold text-rose-300 transition cursor-pointer"
                  >
                    <Trash2 size={14} />
                    Delete
                  </button>

                </div>

              </div>
            );
          })}

        </div>
      )}

      {/* ========================================
          10. REQUESTS MODAL
      ======================================== */}

      {requestsPet && (

        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-sm p-4">

          <div className="w-full max-w-2xl rounded-3xl border border-white/15 bg-[#080C14] p-6 sm:p-7 text-white shadow-2xl space-y-5">

            <div className="flex items-center justify-between border-b border-white/10 pb-4">

              <div>
                <h3 className="text-xl font-extrabold">
                  Adoption Requests —{" "}
                  <span className="text-[#F4A261]">
                    {requestsPet.petName}
                  </span>
                </h3>

                <p className="text-xs text-white/60 mt-0.5">
                  Approving one request marks the pet as adopted and rejects other pending requests.
                </p>
              </div>

              <button
                type="button"
                onClick={() => {
                  setRequestsPet(null);
                  setRequestsList([]);
                }}
                className="rounded-xl p-2 text-white/70 hover:bg-white/10 hover:text-white cursor-pointer"
              >
                <X size={20} />
              </button>

            </div>

            {loadingRequests ? (

              <div className="py-10 text-center text-sm text-white/70">
                Loading requests...
              </div>

            ) : requestsList.length === 0 ? (

              <div className="py-10 text-center text-sm text-white/60">
                No adoption requests received for this pet yet.
              </div>

            ) : (

              <div className="max-h-96 overflow-y-auto space-y-3 pr-1">

                {requestsList.map((reqItem) => {
                  const isPending = reqItem.status === "pending";
                  const isBusy = actionLoadingId === reqItem._id;

                  return (
                    <div
                      key={reqItem._id}
                      className="rounded-2xl border border-white/10 bg-[#080C14] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                    >

                      <div className="space-y-1">

                        <div className="flex items-center gap-2.5">

                          <p className="font-bold text-white">
                            {reqItem.applicantName ||
                              reqItem.userName ||
                              reqItem.requesterName ||
                              "Applicant"}
                          </p>

                          <span
                            className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold uppercase ${
                              reqItem.status === "approved"
                                ? "bg-emerald-500/20 text-emerald-300"
                                : reqItem.status === "rejected"
                                ? "bg-rose-500/20 text-rose-300"
                                : "bg-amber-500/20 text-amber-300"
                            }`}
                          >
                            {reqItem.status || "pending"}
                          </span>

                        </div>

                        <p className="text-xs text-white/70">
                          {reqItem.applicantEmail ||
                            reqItem.userEmail ||
                            reqItem.requesterEmail ||
                            "Email not available"}
                        </p>

                        <p className="text-xs text-white/60">
                          Pickup Date:{" "}
                          <span className="text-white/85">
                            {reqItem.pickupDate || "Not specified"}
                          </span>
                        </p>

                        {reqItem.message && (
                          <p className="text-xs text-white/75 italic pt-1">
                            &ldquo;{reqItem.message}&rdquo;
                          </p>
                        )}

                      </div>

                      {isPending && (

                        <div className="flex items-center gap-2 shrink-0">

                          <button
                            type="button"
                            disabled={isBusy}
                            onClick={() => handleApproveRequest(reqItem)}
                            className="inline-flex items-center gap-1 rounded-xl bg-emerald-500 hover:bg-emerald-400 px-3.5 py-2 text-xs font-bold text-slate-950 transition disabled:opacity-50 cursor-pointer"
                          >
                            <Check size={15} />
                            Approve
                          </button>

                          <button
                            type="button"
                            disabled={isBusy}
                            onClick={() => handleRejectRequest(reqItem)}
                            className="inline-flex items-center gap-1 rounded-xl bg-rose-500 hover:bg-rose-400 px-3.5 py-2 text-xs font-bold text-white transition disabled:opacity-50 cursor-pointer"
                          >
                            <X size={15} />
                            Reject
                          </button>

                        </div>
                      )}

                    </div>
                  );
                })}

              </div>
            )}

          </div>

        </div>
      )}

      {/* ========================================
          11. EDIT PET MODAL
      ======================================== */}

      {editingPet && (

        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-sm p-4 overflow-y-auto">

          <form
            onSubmit={handleUpdatePet}
            className="w-full max-w-2xl rounded-3xl border border-white/15 bg-[#080C14] p-6 sm:p-7 text-white shadow-2xl space-y-4 my-8"
          >

            <div className="flex items-center justify-between border-b border-white/10 pb-3">

              <h3 className="text-xl font-extrabold">
                Update Pet Listing
              </h3>

              <button
                type="button"
                onClick={() => setEditingPet(null)}
                className="rounded-xl p-2 text-white/70 hover:bg-white/10 cursor-pointer"
              >
                <X size={20} />
              </button>

            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

              {/* Pet Name */}
              <div>
                <label className="block text-xs font-bold uppercase text-white/65 mb-1">
                  Pet Name
                </label>

                <input
                  type="text"
                  value={editingPet.petName || ""}
                  onChange={(e) =>
                    setEditingPet({
                      ...editingPet,
                      petName: e.target.value,
                    })
                  }
                  required
                  className="w-full rounded-xl border border-white/15 bg-[#080C14] px-3.5 py-2.5 text-sm text-white"
                />
              </div>

              {/* Species */}
              <div>
                <label className="block text-xs font-bold uppercase text-white/65 mb-1">
                  Species
                </label>

                <select
                  value={editingPet.species || "Dog"}
                  onChange={(e) =>
                    setEditingPet({
                      ...editingPet,
                      species: e.target.value,
                    })
                  }
                  className="w-full rounded-xl border border-white/15 bg-[#080C14] px-3.5 py-2.5 text-sm text-white"
                >
                  <option value="Dog">Dog</option>
                  <option value="Cat">Cat</option>
                  <option value="Bird">Bird</option>
                  <option value="Rabbit">Rabbit</option>
                  <option value="Hamster">Hamster</option>
                </select>
              </div>

              {/* Breed */}
              <div>
                <label className="block text-xs font-bold uppercase text-white/65 mb-1">
                  Breed
                </label>

                <input
                  type="text"
                  value={editingPet.breed || ""}
                  onChange={(e) =>
                    setEditingPet({
                      ...editingPet,
                      breed: e.target.value,
                    })
                  }
                  required
                  className="w-full rounded-xl border border-white/15 bg-[#123B2B] px-3.5 py-2.5 text-sm text-white"
                />
              </div>

              {/* Age */}
              <div>
                <label className="block text-xs font-bold uppercase text-white/65 mb-1">
                  Age
                </label>

                <input
                  type="text"
                  value={editingPet.age || ""}
                  onChange={(e) =>
                    setEditingPet({
                      ...editingPet,
                      age: e.target.value,
                    })
                  }
                  required
                  className="w-full rounded-xl border border-white/15 bg-[#123B2B] px-3.5 py-2.5 text-sm text-white"
                />
              </div>

              {/* Gender */}
              <div>
                <label className="block text-xs font-bold uppercase text-white/65 mb-1">
                  Gender
                </label>

                <select
                  value={editingPet.gender || "Male"}
                  onChange={(e) =>
                    setEditingPet({
                      ...editingPet,
                      gender: e.target.value,
                    })
                  }
                  className="w-full rounded-xl border border-white/15 bg-[#123B2B] px-3.5 py-2.5 text-sm text-white"
                >
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                </select>
              </div>

              {/* Image URL */}
              <div>
                <label className="block text-xs font-bold uppercase text-white/65 mb-1">
                  Image URL
                </label>

                <input
                  type="url"
                  value={editingPet.image || editingPet.imageUrl || ""}
                  onChange={(e) =>
                    setEditingPet({
                      ...editingPet,
                      image: e.target.value,
                      imageUrl: e.target.value,
                    })
                  }
                  required
                  className="w-full rounded-xl border border-white/15 bg-[#123B2B] px-3.5 py-2.5 text-sm text-white"
                />
              </div>

              {/* Health Status */}
              <div>
                <label className="block text-xs font-bold uppercase text-white/65 mb-1">
                  Health Status
                </label>

                <input
                  type="text"
                  value={editingPet.healthStatus || ""}
                  onChange={(e) =>
                    setEditingPet({
                      ...editingPet,
                      healthStatus: e.target.value,
                    })
                  }
                  required
                  className="w-full rounded-xl border border-white/15 bg-[#123B2B] px-3.5 py-2.5 text-sm text-white"
                />
              </div>

              {/* Vaccination Status */}
              <div>
                <label className="block text-xs font-bold uppercase text-white/65 mb-1">
                  Vaccination Status
                </label>

                <input
                  type="text"
                  value={editingPet.vaccinationStatus || ""}
                  onChange={(e) =>
                    setEditingPet({
                      ...editingPet,
                      vaccinationStatus: e.target.value,
                    })
                  }
                  required
                  className="w-full rounded-xl border border-white/15 bg-[#123B2B] px-3.5 py-2.5 text-sm text-white"
                />
              </div>

              {/* Location */}
              <div>
                <label className="block text-xs font-bold uppercase text-white/65 mb-1">
                  Location
                </label>

                <input
                  type="text"
                  value={editingPet.location || ""}
                  onChange={(e) =>
                    setEditingPet({
                      ...editingPet,
                      location: e.target.value,
                    })
                  }
                  required
                  className="w-full rounded-xl border border-white/15 bg-[#123B2B] px-3.5 py-2.5 text-sm text-white"
                />
              </div>

              {/* Adoption Fee */}
              <div>
                <label className="block text-xs font-bold uppercase text-white/65 mb-1">
                  Adoption Fee ($)
                </label>

                <input
                  type="number"
                  min="0"
                  value={editingPet.adoptionFee ?? 0}
                  onChange={(e) =>
                    setEditingPet({
                      ...editingPet,
                      adoptionFee: e.target.value,
                    })
                  }
                  required
                  className="w-full rounded-xl border border-white/15 bg-[#123B2B] px-3.5 py-2.5 text-sm text-white"
                />
              </div>

            </div>

            {/* Description */}
            <div>
              <label className="block text-xs font-bold uppercase text-white/65 mb-1">
                Description
              </label>

              <textarea
                rows="3"
                value={editingPet.description || ""}
                onChange={(e) =>
                  setEditingPet({
                    ...editingPet,
                    description: e.target.value,
                  })
                }
                required
                className="w-full rounded-xl border border-white/15 bg-[#123B2B] px-3.5 py-2.5 text-sm text-white"
              />
            </div>

            {/* Edit Buttons */}
            <div className="flex justify-end gap-3 pt-2">

              <button
                type="button"
                onClick={() => setEditingPet(null)}
                className="rounded-xl border border-white/15 bg-white/5 px-5 py-2.5 text-sm font-semibold text-white hover:bg-white/10 cursor-pointer"
              >
                Cancel
              </button>

              <button
                type="submit"
                disabled={savingEdit}
                className="rounded-xl bg-[#F4A261] hover:bg-[#e8914d] px-6 py-2.5 text-sm font-bold text-[#123B2B] disabled:opacity-60 cursor-pointer"
              >
                {savingEdit ? "Saving..." : "Save Changes"}
              </button>

            </div>

          </form>

        </div>
      )}

      {/* ========================================
          12. DELETE CONFIRMATION MODAL
      ======================================== */}

      {deletingPet && (

        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-sm p-4">

          <div className="w-full max-w-md rounded-3xl border border-white/15 bg-[#0E2F22] p-6 sm:p-7 text-center text-white shadow-2xl space-y-4">

            <AlertTriangle
              size={44}
              className="mx-auto text-rose-400"
            />

            <h3 className="text-xl font-extrabold">
              Delete Listing?
            </h3>

            <p className="text-sm text-white/70">
              Are you sure you want to remove{" "}
              <span className="font-bold text-white">
                {deletingPet.petName}
              </span>
              ? This action cannot be undone.
            </p>

            <div className="flex justify-center gap-3 pt-2">

              <button
                type="button"
                onClick={() => setDeletingPet(null)}
                className="rounded-xl border border-white/15 bg-white/5 px-5 py-2.5 text-sm font-semibold text-white hover:bg-white/10 cursor-pointer"
              >
                Cancel
              </button>

              <button
                type="button"
                disabled={deleting}
                onClick={handleConfirmDelete}
                className="rounded-xl bg-rose-600 hover:bg-rose-500 px-5 py-2.5 text-sm font-bold text-white disabled:opacity-60 cursor-pointer"
              >
                {deleting ? "Deleting..." : "Confirm Delete"}
              </button>

            </div>

          </div>

        </div>
      )}

    </div>
  );
}
