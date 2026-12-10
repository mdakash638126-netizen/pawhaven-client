
"use client";

import { Suspense, useState, useRef, useEffect } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import toast from "react-hot-toast";

import {
  Menu,
  X,
  PawPrint,
  UserRound,
  LogOut,
  ChevronDown,
  ListChecks,
  PlusCircle,
  ClipboardList,
} from "lucide-react";

import { authClient } from "@/lib/auth-client";
import Image from "next/image";

function NavbarContent() {
  const pathname = usePathname();
  const router = useRouter();

  const { data: session, isPending } = authClient.useSession();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);

  const dropdownRef = useRef(null);

  const user = session?.user;

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target)
      ) {
        setDropdownOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  // Close menus when route changes
  useEffect(() => {
    setMobileMenuOpen(false);
    setDropdownOpen(false);
  }, [pathname]);

  // Logout
  const handleLogout = async () => {
    try {
      setLoggingOut(true);

      const { error } = await authClient.signOut();

      if (error) {
        console.error("Logout failed:", error);
        toast.error(error.message || "Logout failed!");
        return;
      }

      setDropdownOpen(false);
      setMobileMenuOpen(false);

      toast.success("Logged out successfully!");

      router.replace("/");
      router.refresh();
    } catch (error) {
      console.error("Logout error:", error);
      toast.error("Something went wrong during logout.");
    } finally {
      setLoggingOut(false);
    }
  };

  // Close menus
  const closeMenus = () => {
    setDropdownOpen(false);
    setMobileMenuOpen(false);
  };

  // Active link
  const isActive = (href) => {
    if (!pathname) return false;

    if (href === "/") {
      return pathname === "/";
    }

    return pathname === href || pathname.startsWith(`${href}/`);
  };

  // Navigation links
  const navigationLinks = [
    {
      name: "Home",
      href: "/",
    },
    {
      name: "All Pets",
      href: "/all-pets",
    },
  ];

  // Dashboard links
  const dashboardLinks = [
    {
      name: "My Requests",
      href: "/dashboard/my-requests",
      icon: ListChecks,
    },
    {
      name: "Add Pet",
      href: "/dashboard/add-pet",
      icon: PlusCircle,
    },
    {
      name: "My Listings",
      href: "/dashboard/my-listings",
      icon: ClipboardList,
    },
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b border-white/15 bg-[#080C14] text-white backdrop-blur-md">

      <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-8">

        {/* Logo */}
        <Link
          href="/"
          onClick={closeMenus}
          className="group inline-flex items-center gap-3"
        >
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white text-[#174D38] transition-transform group-hover:scale-105">
            <PawPrint size={24} />
          </div>

          <div>
            <span className="block text-2xl font-extrabold leading-none tracking-tight">
              PawHaven<span className="text-[#F4A261]">.</span>
            </span>

            <span className="text-[9px] uppercase tracking-[2px] text-white/60">
              Find Your Forever Friend
            </span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-8 md:flex">
          {navigationLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`text-sm font-semibold transition ${
                isActive(link.href)
                  ? "text-[#F4A261]"
                  : "text-white/80 hover:text-[#F4A261]"
              }`}
            >
              {link.name}
            </Link>
          ))}
        </div>

        {/* Desktop Authentication */}
        <div className="hidden items-center gap-3 md:flex">

          {isPending ? (
            <div className="h-11 w-32 animate-pulse rounded-xl bg-white/10" />
          ) : user ? (

            /* Profile Dropdown */
            <div className="relative" ref={dropdownRef}>

              <button
                type="button"
                onClick={() => setDropdownOpen((prev) => !prev)}
                aria-expanded={dropdownOpen}
                aria-label="Open profile menu"
                className="flex cursor-pointer items-center gap-2.5 rounded-xl border border-white/15 bg-[#0E2F22] px-3.5 py-2 text-white transition hover:border-[#F4A261]/60"
              >
                {user.image ? (
                  <Image
                    src={user.image}
                    alt={user.name || "User"}
                    className="h-8 w-8 rounded-full border border-[#F4A261] object-cover"
                    width={40}
                    height={40}
                  />
                ) : (
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#F4A261] text-[#123B2B]">
                    <UserRound size={17} />
                  </div>
                )}

                <span className="max-w-28 truncate text-sm font-semibold">
                  {user.name || "My Account"}
                </span>

                <ChevronDown
                  size={16}
                  className={`text-white/70 transition-transform ${
                    dropdownOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              {dropdownOpen && (
                <div className="absolute right-0 z-50 mt-2.5 w-60 rounded-2xl border border-white/15 bg-[#080C14] py-2 shadow-2xl">

                  {/* User Information */}
                  <div className="border-b border-white/10 px-4 py-2.5">
                    <p className="truncate text-sm font-bold text-white">
                      {user.name || "Member"}
                    </p>

                    <p className="truncate text-xs text-white/60">
                      {user.email}
                    </p>
                  </div>

                  {/* Dashboard Links */}
                  <div className="space-y-0.5 py-1.5">
                    {dashboardLinks.map((link) => {
                      const Icon = link.icon;

                      return (
                        <Link
                          key={link.href}
                          href={link.href}
                          onClick={closeMenus}
                          className={`flex items-center gap-3 px-4 py-2.5 text-sm font-medium transition ${
                            isActive(link.href)
                              ? "bg-white/10 text-[#F4A261]"
                              : "text-white/85 hover:bg-white/10 hover:text-[#F4A261]"
                          }`}
                        >
                          <Icon size={17} className="text-[#F4A261]" />
                          {link.name}
                        </Link>
                      );
                    })}
                  </div>

                  {/* Logout */}
                  <div className="mt-1 border-t border-white/10 pt-1.5">
                    <button
                      type="button"
                      onClick={handleLogout}
                      disabled={loggingOut}
                      className="flex w-full cursor-pointer items-center gap-3 px-4 py-2.5 text-left text-sm font-semibold text-rose-400 transition hover:bg-rose-500/10 disabled:opacity-60"
                    >
                      <LogOut size={17} />
                      {loggingOut ? "Logging out..." : "Logout"}
                    </button>
                  </div>
                </div>
              )}
            </div>

          ) : (

            /* Login / Register */
            <div className="flex items-center gap-3">
              <Link
                href="/login"
                className="rounded-xl px-4 py-2.5 text-sm font-semibold text-white/85 transition hover:text-[#F4A261]"
              >
                Login
              </Link>

              <Link
                href="/register"
                className="rounded-xl bg-[#F4A261] px-5 py-2.5 text-sm font-bold text-[#123B2B] shadow-md transition hover:bg-[#e8914d]"
              >
                Sign Up
              </Link>
            </div>
          )}
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          aria-label="Toggle navigation menu"
          aria-expanded={mobileMenuOpen}
          className="rounded-xl p-2 text-white/80 transition hover:bg-white/10 md:hidden"
        >
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {/* Mobile Navigation */}
      {mobileMenuOpen && (
        <div className="border-t border-white/15 bg-[#0E2F22] px-5 py-5 shadow-2xl md:hidden">

          <div className="flex flex-col space-y-2">

            {/* Navigation Links */}
            {navigationLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={closeMenus}
                className={`rounded-xl px-3.5 py-2.5 text-sm font-semibold transition ${
                  isActive(link.href)
                    ? "bg-white/10 text-[#F4A261]"
                    : "text-white/85 hover:bg-white/5"
                }`}
              >
                {link.name}
              </Link>
            ))}

            {/* Authentication */}
            {!isPending && (
              user ? (

                <div className="mt-2 space-y-2 border-t border-white/15 pt-3">

                  {/* User Information */}
                  <div className="flex items-center gap-3 px-3.5 py-2">
                    {user.image ? (
                      <Image
                        src={user.image}
                        alt={user.name || "User"}
                        className="h-10 w-10 rounded-full border border-[#F4A261] object-cover"
                        width={40}
                        height={40}
                      />
                    ) : (
                      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#F4A261] text-[#123B2B]">
                        <UserRound size={20} />
                      </div>
                    )}

                    <div className="min-w-0">
                      <p className="truncate text-sm font-bold text-white">
                        {user.name || "My Account"}
                      </p>

                      <p className="truncate text-xs text-white/60">
                        {user.email}
                      </p>
                    </div>
                  </div>

                  {/* Dashboard Links */}
                  {dashboardLinks.map((link) => {
                    const Icon = link.icon;

                    return (
                      <Link
                        key={link.href}
                        href={link.href}
                        onClick={closeMenus}
                        className={`flex items-center gap-2.5 rounded-xl px-3.5 py-2.5 text-sm font-medium transition ${
                          isActive(link.href)
                            ? "bg-white/10 text-[#F4A261]"
                            : "text-white/85 hover:bg-white/10 hover:text-[#F4A261]"
                        }`}
                      >
                        <Icon size={17} className="text-[#F4A261]" />
                        {link.name}
                      </Link>
                    );
                  })}

                  {/* Logout */}
                  <button
                    type="button"
                    onClick={handleLogout}
                    disabled={loggingOut}
                    className="flex w-full cursor-pointer items-center gap-2.5 rounded-xl px-3.5 py-2.5 text-left text-sm font-semibold text-rose-400 transition hover:bg-rose-500/10 disabled:opacity-60"
                  >
                    <LogOut size={17} />
                    {loggingOut ? "Logging out..." : "Logout"}
                  </button>
                </div>

              ) : (

                <div className="mt-2 flex flex-col gap-2.5 border-t border-white/15 pt-3">
                  <Link
                    href="/login"
                    onClick={closeMenus}
                    className="rounded-xl border border-white/15 px-4 py-2.5 text-center text-sm font-semibold text-white transition hover:bg-white/5"
                  >
                    Login
                  </Link>

                  <Link
                    href="/register"
                    onClick={closeMenus}
                    className="rounded-xl bg-[#F4A261] px-4 py-2.5 text-center text-sm font-bold text-[#123B2B] transition hover:bg-[#e8914d]"
                  >
                    Sign Up
                  </Link>
                </div>
              )
            )}
          </div>
        </div>
      )}
    </header>
  );
}

export default function Navbar() {
  return (
    <Suspense
      fallback={
        <div className="h-20 w-full border-b border-white/15 bg-[#080C14]" />
      }
    >
      <NavbarContent />
    </Suspense>
  );
}
