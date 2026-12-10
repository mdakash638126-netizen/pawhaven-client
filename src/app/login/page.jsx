
"use client";

import { Suspense, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import toast from "react-hot-toast";
import {
    ShieldCheck,
    Eye,
    EyeOff,
    Terminal,
} from "lucide-react";
import { FcGoogle } from "react-icons/fc";
import { authClient } from "@/lib/auth-client";

function LoginContent() {
    const router = useRouter();
    const searchParams = useSearchParams();

    const redirectTo = searchParams.get("redirect") || "/";

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [loading, setLoading] = useState(false);

    // Email and Password Login
    const handleLogin = async (e) => {
        e.preventDefault();

        try {
            setLoading(true);

            const { data, error } = await authClient.signIn.email({
                email: email.trim(),
                password,
                callbackURL: redirectTo,
            });

            if (error) {
                throw new Error(
                    error.message || "Invalid email or password"
                );
            }

            toast.success(
                "Session initialized! Welcome back."
            );

            router.push(redirectTo);
            router.refresh();

        } catch (err) {
            toast.error(
                err?.message || "Failed to login"
            );
        } finally {
            setLoading(false);
        }
    };

    // Google Login
    const handleGoogleLogin = async () => {
        try {
            setLoading(true);

            const { error } = await authClient.signIn.social({
                provider: "google",
                callbackURL: redirectTo,
            });

            if (error) {
                throw new Error(
                    error.message || "Google authentication failed"
                );
            }

        } catch (err) {
            toast.error(
                err?.message || "Google login failed"
            );
            setLoading(false);
        }
    };

    return (
        <main className="min-h-screen bg-[#070B12] text-white flex items-center justify-center px-4 py-12">
            <div className="w-full max-w-md rounded-3xl border border-slate-800/90 bg-[#0B101B] p-7 sm:p-9 shadow-2xl">

                {/* Header */}
                <div className="text-center">
                    <div className="inline-flex items-center justify-center gap-2.5">
                        <ShieldCheck className="h-7 w-7 text-emerald-400 shrink-0" />

                        <h1 className="text-2xl sm:text-3xl font-black uppercase tracking-tight">
                            SECURE{" "}
                            <span className="text-cyan-400">
                                MAINFRAME
                            </span>
                        </h1>
                    </div>

                    <p className="mt-2.5 text-xs sm:text-sm text-slate-400 leading-relaxed">
                        Provide authorization credentials to access your adoption dashboard
                    </p>

                    <div className="mx-auto mt-3 h-1 w-12 rounded-full bg-cyan-400" />
                </div>

                {/* Login Form */}
                <form
                    onSubmit={handleLogin}
                    className="mt-7 space-y-5"
                >
                    {/* Email */}
                    <div>
                        <label className="block text-[11px] font-bold uppercase tracking-widest text-slate-300 mb-2">
                            Email Address
                        </label>

                        <input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="root@system.io"
                            required
                            disabled={loading}
                            className="w-full rounded-xl border border-slate-800 bg-[#070B12] px-4 py-3.5 text-sm text-white placeholder:text-slate-500 focus:border-emerald-500 focus:outline-none transition"
                        />
                    </div>

                    {/* Password */}
                    <div>
                        <label className="block text-[11px] font-bold uppercase tracking-widest text-slate-300 mb-2">
                            Password
                        </label>

                        <div className="relative">
                            <input
                                type={showPassword ? "text" : "password"}
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                placeholder="••••••••••••"
                                required
                                disabled={loading}
                                className="w-full rounded-xl border border-slate-800 bg-[#070B12] px-4 py-3.5 pr-11 text-sm text-white placeholder:text-slate-500 focus:border-emerald-500 focus:outline-none transition"
                            />

                            <button
                                type="button"
                                onClick={() =>
                                    setShowPassword((prev) => !prev)
                                }
                                aria-label="Toggle password visibility"
                                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white transition cursor-pointer"
                            >
                                {showPassword ? (
                                    <EyeOff size={18} />
                                ) : (
                                    <Eye size={18} />
                                )}
                            </button>
                        </div>
                    </div>

                    {/* Login Button */}
                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full flex items-center justify-center gap-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 px-5 py-3.5 text-xs sm:text-sm font-black uppercase tracking-wider text-slate-950 transition disabled:opacity-60 cursor-pointer shadow-lg shadow-emerald-500/15"
                    >
                        <Terminal size={17} />

                        {loading
                            ? "INITIALIZING SESSION..."
                            : "INITIALIZE SESSION PIPELINE"}
                    </button>
                </form>

                {/* SSO Divider */}
                <div className="my-6 flex items-center gap-3">
                    <div className="h-px flex-1 bg-slate-800" />

                    <span className="text-[10px] font-bold uppercase tracking-widest text-slate-500">
                        LINK TO SSO
                    </span>

                    <div className="h-px flex-1 bg-slate-800" />
                </div>

                {/* Google Authentication */}
                <button
                    type="button"
                    onClick={handleGoogleLogin}
                    disabled={loading}
                    className="w-full flex items-center justify-center gap-3 rounded-xl border border-slate-800 bg-[#070B12] hover:border-slate-700 hover:bg-slate-900/80 px-5 py-3.5 text-xs sm:text-sm font-extrabold uppercase tracking-wider text-white transition disabled:opacity-60 cursor-pointer"
                >
                    <FcGoogle size={20} />

                    INJECT GOOGLE AUTH PROTOCOL
                </button>

                {/* Register Link */}
                <p className="mt-6 text-center text-xs text-slate-400">
                    Don&apos;t have an account?{" "}

                    <Link
                        href="/register"
                        className="font-bold text-emerald-400 hover:text-emerald-300 hover:underline"
                    >
                        Register
                    </Link>
                </p>
            </div>
        </main>
    );
}

// Suspense Wrapper
export default function LoginPage() {
    return (
        <Suspense
            fallback={
                <main className="min-h-screen bg-[#070B12] flex items-center justify-center">
                    <div className="h-12 w-12 animate-spin rounded-full border-4 border-slate-800 border-t-emerald-500" />
                </main>
            }
        >
            <LoginContent />
        </Suspense>
    );
}
