
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
    ListChecks,
    PlusCircle,
    ClipboardList,
    Home,
    PawPrint,
    Menu,
    X,
    UserRound,
} from "lucide-react";
import { authClient } from "@/lib/auth-client";
import Image from "next/image";

export default function DashboardLayout({ children }) {
    const pathname = usePathname();
    const router = useRouter();

    const { data: session, isPending } = authClient.useSession();

    const [sidebarOpen, setSidebarOpen] = useState(false);

    const user = session?.user;

    // Redirect unauthenticated users
    useEffect(() => {
        if (!isPending && !user) {
            const redirectPath = pathname || "/dashboard/my-listings";

            router.replace(
                "/login?redirect=" + encodeURIComponent(redirectPath)
            );
        }
    }, [isPending, user, router, pathname]);

    const navItems = [
        {
            label: "My Requests",
            href: "/dashboard/my-requests",
            icon: ListChecks,
        },
        {
            label: "Add Pet",
            href: "/dashboard/add-pet",
            icon: PlusCircle,
        },
        {
            label: "My Listings",
            href: "/dashboard/my-listings",
            icon: ClipboardList,
        },
    ];

    return (
        <div className="relative min-h-screen bg-[#123B2B] text-white flex flex-col lg:flex-row">

            {/* Authentication Loading Overlay */}
            {isPending && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#123B2B]">
                    <div className="text-center">
                        <div className="mx-auto h-12 w-12 animate-spin rounded-full border-4 border-white/15 border-t-[#F4A261]" />

                        <p className="mt-4 text-sm text-white/70">
                            Verifying dashboard session...
                        </p>
                    </div>
                </div>
            )}

            {/* Mobile Top Bar */}
            <div className="lg:hidden flex items-center justify-between px-5 py-4 bg-[#080C14] border-b border-white/15">
                <span className="font-bold text-base text-[#F4A261]">
                    Dashboard Menu
                </span>

                <button
                    type="button"
                    onClick={() => setSidebarOpen((prev) => !prev)}
                    className="p-2 rounded-lg bg-white/10 text-white"
                >
                    {sidebarOpen ? <X size={20} /> : <Menu size={20} />}
                </button>
            </div>

            {/* Sidebar */}
            <aside
                className={`${
                    sidebarOpen ? "block" : "hidden"
                } lg:block w-full lg:w-72 shrink-0 bg-[#080C14] border-b lg:border-b-0 lg:border-r border-white/15 p-6 flex flex-col justify-between`}
            >
                <div>

                    {/* User Info Card */}
                    <div className="flex items-center gap-3.5 p-3.5 rounded-2xl bg-[#080C14] border border-white/10 mb-7">

                        {user?.image ? (
                            <Image
                                src={user.image}
                                alt={user.name || "User"}
                                className="h-11 w-11 rounded-full object-cover border border-[#F4A261]"
                                width={44}
                                height={44}
                            />
                        ) : (
                            <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#F4A261] text-[#123B2B]">
                                <UserRound size={20} />
                            </div>
                        )}

                        <div className="min-w-0">
                            <p className="text-sm font-bold text-white truncate">
                                {user?.name || "Member"}
                            </p>

                            <p className="text-xs text-white/60 truncate">
                                {user?.email || ""}
                            </p>
                        </div>
                    </div>

                    {/* Dashboard Links */}
                    <p className="px-3 mb-2.5 text-[10px] font-bold uppercase tracking-widest text-white/45">
                        Dashboard Navigation
                    </p>

                    <nav className="space-y-1.5">
                        {navItems.map((item) => {
                            const Icon = item.icon;
                            const active = pathname === item.href;

                            return (
                                <Link
                                    key={item.href}
                                    href={item.href}
                                    onClick={() => setSidebarOpen(false)}
                                    className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition ${
                                        active
                                            ? "bg-[#F4A261] text-[#123B2B] shadow-md"
                                            : "text-white/80 hover:bg-white/10 hover:text-[#F4A261]"
                                    }`}
                                >
                                    <Icon size={18} />
                                    {item.label}
                                </Link>
                            );
                        })}
                    </nav>

                    {/* Back to Public Pages */}
                    <div className="mt-8 pt-6 border-t border-white/15 space-y-1.5">

                        <Link
                            href="/"
                            className="flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium text-white/70 hover:bg-white/10 hover:text-white transition"
                        >
                            <Home size={17} />
                            Back to Home
                        </Link>

                        <Link
                            href="/all-pets"
                            className="flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium text-white/70 hover:bg-white/10 hover:text-white transition"
                        >
                            <PawPrint size={17} />
                            Browse All Pets
                        </Link>
                    </div>
                </div>
            </aside>

            {/* Main Content Area */}
            <main className="flex-1 p-5 sm:p-8 lg:p-10 max-w-6xl w-full mx-auto bg-[#080C14]">
                {children}
            </main>
        </div>
    );
}
