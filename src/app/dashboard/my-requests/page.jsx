
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import toast from "react-hot-toast";
import { ListChecks, Eye, Trash2 } from "lucide-react";
import { authClient } from "@/lib/auth-client";

export default function MyRequestsPage() {
  const { data: session, isPending } = authClient.useSession();
  const user = session?.user;

  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [cancellingId, setCancellingId] = useState("");

  // ========================================
  // 1. FETCH MY ADOPTION REQUESTS
  // ========================================

  useEffect(() => {
    if (isPending) return;

    if (!user?.id) {
      setRequests([]);
      setLoading(false);
      return;
    }

    const fetchMyRequests = async () => {
      try {
        setLoading(true);

        const res = await fetch(
          "/api/backend/api/requests/my-requests",
          {
            method: "GET",
            cache: "no-store",
          }
        );

        const result = await res.json();

        if (!res.ok) {
          throw new Error(
            result.message || "Failed to load your adoption requests."
          );
        }

        const list = Array.isArray(result)
          ? result
          : Array.isArray(result.data)
          ? result.data
          : [];

        setRequests(list);
      } catch (error) {
        console.error("Fetch My Requests Error:", error);

        toast.error(
          error.message || "Failed to load your adoption requests."
        );

        setRequests([]);
      } finally {
        setLoading(false);
      }
    };

    fetchMyRequests();
  }, [isPending, user?.id]);

  // ========================================
  // 2. CANCEL ADOPTION REQUEST
  // ========================================

  const handleCancelRequest = async (id) => {
    try {
      setCancellingId(id);

      const res = await fetch(
        `/api/backend/api/requests/${id}`,
        {
          method: "DELETE",
        }
      );

      const data = await res.json();

      if (!res.ok) {
        throw new Error(
          data.message || "Failed to cancel request."
        );
      }

      toast.success("Adoption request cancelled.");

      setRequests((prev) =>
        prev.filter((item) => item._id !== id)
      );
    } catch (error) {
      console.error("Cancel Request Error:", error);

      toast.error(
        error.message || "Could not cancel request."
      );
    } finally {
      setCancellingId("");
    }
  };

  // ========================================
  // 3. LOADING SCREEN
  // ========================================

  if (loading || isPending) {
    return (
      <div className="flex min-h-[55vh] items-center justify-center">
        <div className="text-center">

          <div className="mx-auto h-12 w-12 animate-spin rounded-full border-4 border-white/15 border-t-[#F4A261]" />

          <p className="mt-4 text-sm text-white/70">
            Loading your adoption requests...
          </p>

        </div>
      </div>
    );
  }

  // ========================================
  // 4. MAIN UI
  // ========================================

  return (
    <div className="space-y-6">

      {/* Header */}
      <div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-white flex items-center gap-2.5">
          <ListChecks className="text-[#F4A261]" />
          My Requests
        </h1>

        <p className="mt-1 text-sm text-white/65">
          Track the status of your pet adoption requests or cancel pending ones.
        </p>
      </div>

      {/* Empty State */}
      {requests.length === 0 ? (

        <div className="rounded-3xl border border-white/15 bg-[#080C14] p-12 text-center space-y-4">

          <p className="text-lg font-bold text-white">
            No adoption requests yet
          </p>

          <p className="text-sm text-white/65 max-w-md mx-auto">
            Browse available pets and submit an adoption request to see it listed here.
          </p>

          <Link
            href="/all-pets"
            className="inline-flex items-center rounded-xl bg-[#080C14] hover:bg-[#e8914d] px-6 py-3 text-sm font-bold text-[#123B2B] transition"
          >
            Browse Pets
          </Link>

        </div>

      ) : (

        /* Requests Table */
        <div className="overflow-x-auto rounded-3xl border border-white/15 bg-[#080C14] shadow-2xl">

          <table className="w-full text-left text-sm text-white">

            <thead className="bg-[#080C14] text-xs uppercase tracking-wider text-white/65 border-b border-white/10">

              <tr>
                <th className="px-5 py-4">
                  Pet Name
                </th>

                <th className="px-5 py-4">
                  Request Date
                </th>

                <th className="px-5 py-4">
                  Pickup Date
                </th>

                <th className="px-5 py-4">
                  Status
                </th>

                <th className="px-5 py-4 text-right">
                  Actions
                </th>
              </tr>

            </thead>

            <tbody className="divide-y divide-white/10">

              {requests.map((item) => {

                const status = (
                  item.status || "pending"
                ).toLowerCase();

                const isBusy = cancellingId === item._id;

                return (

                  <tr
                    key={item._id}
                    className="hover:bg-white/[0.03] transition"
                  >

                    {/* Pet Name */}
                    <td className="px-5 py-4 font-bold text-white">
                      {item.petName || "Pet"}
                    </td>

                    {/* Request Date */}
                    <td className="px-5 py-4 text-white/75">
                      {item.requestDate || item.createdAt
                        ? new Date(
                            item.requestDate || item.createdAt
                          ).toLocaleDateString()
                        : "—"}
                    </td>

                    {/* Pickup Date */}
                    <td className="px-5 py-4 text-white/75">
                      {item.pickupDate || "—"}
                    </td>

                    {/* Status */}
                    <td className="px-5 py-4">

                      <span
                        className={`inline-block rounded-full px-3 py-1 text-xs font-bold capitalize ${
                          status === "approved"
                            ? "bg-emerald-500/20 text-emerald-300"
                            : status === "rejected"
                            ? "bg-rose-500/20 text-rose-300"
                            : "bg-amber-500/20 text-amber-300"
                        }`}
                      >
                        {status}
                      </span>

                    </td>

                    {/* Actions */}
                    <td className="px-5 py-4 text-right space-x-2 whitespace-nowrap">

                      {/* View Pet */}
                      {item.petId && (

                        <Link
                          href={`/pets/${item.petId}`}
                          className="inline-flex items-center gap-1 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 px-3.5 py-2 text-xs font-semibold text-white transition"
                        >
                          <Eye size={14} />
                          View
                        </Link>

                      )}

                      {/* Cancel Pending Request */}
                      {status === "pending" && (

                        <button
                          type="button"
                          disabled={isBusy}
                          onClick={() =>
                            handleCancelRequest(item._id)
                          }
                          className="inline-flex items-center gap-1 rounded-xl bg-[#080C14] hover:bg-rose-500/25 border border-rose-500/30 px-3.5 py-2 text-xs font-semibold text-rose-300 transition disabled:opacity-50 cursor-pointer"
                        >
                          <Trash2 size={14} />

                          {isBusy
                            ? "Cancelling..."
                            : "Cancel"}
                        </button>

                      )}

                    </td>

                  </tr>

                );

              })}

            </tbody>

          </table>

        </div>

      )}

    </div>
  );
}
