
"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import {
    UserPlus,
    Eye,
    EyeOff,
    Terminal,
} from "lucide-react";
import { FcGoogle } from "react-icons/fc";
import { authClient } from "@/lib/auth-client";

export default function RegisterPage() {
    const router = useRouter();

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [photoURL, setPhotoURL] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");

    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const [loading, setLoading] = useState(false);

    // ========================================
    // 1. PASSWORD VALIDATION
    // ========================================

    const validatePassword = (pass) => {
        if (pass.length < 8) {
            return "Password must be at least 8 characters long.";
        }

        if (pass.length > 128) {
            return "Password cannot exceed 128 characters.";
        }

        if (!/[A-Z]/.test(pass)) {
            return "Password must contain at least one uppercase letter.";
        }

        if (!/[a-z]/.test(pass)) {
            return "Password must contain at least one lowercase letter.";
        }

        return null;
    };

    // ========================================
    // 2. REGISTRATION HANDLER
    // ========================================

    const handleRegister = async (e) => {
        e.preventDefault();

        if (loading) return;

        const trimmedName = name.trim();
        const trimmedEmail = email.trim().toLowerCase();
        const trimmedPhotoURL = photoURL.trim();

        // Name validation
        if (!trimmedName) {
            toast.error("Please enter your full name.");
            return;
        }

        if (trimmedName.length < 2) {
            toast.error("Name must contain at least 2 characters.");
            return;
        }

        // Email validation
        if (!trimmedEmail) {
            toast.error("Please enter your email address.");
            return;
        }

        // Password validation
        const passError = validatePassword(password);

        if (passError) {
            toast.error(passError);
            return;
        }

        // Confirm password
        if (password !== confirmPassword) {
            toast.error("Password and Confirm Password must be the same.");
            return;
        }

        // Optional photo URL validation
        if (trimmedPhotoURL) {
            try {
                const photoUrlObject = new URL(trimmedPhotoURL);

                if (!["http:", "https:"].includes(photoUrlObject.protocol)) {
                    toast.error("Photo URL must start with http or https.");
                    return;
                }
            } catch {
                toast.error("Please enter a valid photo URL.");
                return;
            }
        }

        try {
            setLoading(true);

            // Registration payload
            const registrationData = {
                name: trimmedName,
                email: trimmedEmail,
                password,
                callbackURL: "/login",
            };

            // Optional profile image
            if (trimmedPhotoURL) {
                registrationData.image = trimmedPhotoURL;
            }

            const { data, error } = await authClient.signUp.email(
                registrationData
            );

            // Better Auth error handling
            if (error) {
                console.error("Better Auth Registration Error:", error);

                console.error(
                    "Better Auth Error Details:",
                    JSON.stringify(
                        error,
                        Object.getOwnPropertyNames(error),
                        2
                    )
                );

                const errorMessage =
                    error.message ||
                    error.error?.message ||
                    "Registration failed. Please try again.";

                toast.error(errorMessage);
                return;
            }

            // Check registration response
            if (!data?.user) {
                throw new Error(
                    "Account creation could not be confirmed. Please try again."
                );
            }

            toast.success(
                "Account created successfully! Please login."
            );

            // Redirect to Login Page
            router.replace("/login");

            router.refresh();

        } catch (err) {
            console.error("Registration Failed:", err);

            toast.error(
                err?.message || "Failed to register. Please try again."
            );
        } finally {
            setLoading(false);
        }
    };

    // ========================================
    // 3. GOOGLE AUTHENTICATION
    // ========================================

    const handleGoogleLogin = async () => {
        if (loading) return;

        try {
            setLoading(true);

            const { error } = await authClient.signIn.social({
                provider: "google",
                callbackURL: "/",
            });

            if (error) {
                throw new Error(
                    error.message || "Google authentication failed."
                );
            }

        } catch (err) {
            console.error("Google Authentication Error:", err);

            toast.error(
                err?.message || "Google login failed."
            );

            setLoading(false);
        }
    };

    // ========================================
    // 4. PAGE UI
    // ========================================

    return (
        <main className="min-h-screen bg-[#070B12] text-white flex items-center justify-center px-4 py-12">

            <div className="w-full max-w-md rounded-3xl border border-slate-800/90 bg-[#0B101B] p-7 sm:p-9 shadow-2xl">

                {/* Header */}
                <div className="text-center">

                    <div className="inline-flex items-center justify-center gap-2.5">

                        <UserPlus className="h-7 w-7 text-emerald-400 shrink-0" />

                        <h1 className="text-2xl sm:text-3xl font-black uppercase tracking-tight">
                            PROVISION{" "}
                            <span className="text-cyan-400">
                                IDENTITY
                            </span>
                        </h1>

                    </div>

                    <p className="mt-2.5 text-xs sm:text-sm text-slate-400 leading-relaxed">
                        Initialize new credentials to build an active adoption profile
                    </p>

                    <div className="mx-auto mt-3 h-1 w-12 rounded-full bg-cyan-400" />

                </div>

                {/* Registration Form */}
                <form
                    onSubmit={handleRegister}
                    className="mt-7 space-y-4"
                >

                    {/* Full Name */}
                    <div>

                        <label className="block text-[11px] font-bold uppercase tracking-widest text-slate-300 mb-1.5">
                            Full Name
                        </label>

                        <input
                            type="text"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            placeholder="Enter operator name"
                            required
                            minLength={2}
                            maxLength={100}
                            autoComplete="name"
                            disabled={loading}
                            className="w-full rounded-xl border border-slate-800 bg-[#070B12] px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-emerald-500 focus:outline-none transition"
                        />

                    </div>

                    {/* Email */}
                    <div>

                        <label className="block text-[11px] font-bold uppercase tracking-widest text-slate-300 mb-1.5">
                            Email Address
                        </label>

                        <input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="root@system.io"
                            required
                            autoComplete="email"
                            disabled={loading}
                            className="w-full rounded-xl border border-slate-800 bg-[#070B12] px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-emerald-500 focus:outline-none transition"
                        />

                    </div>

                    {/* Photo URL */}
                    <div>

                        <label className="block text-[11px] font-bold uppercase tracking-widest text-slate-300 mb-1.5">
                            Photo URL
                            <span className="ml-2 text-slate-500 normal-case tracking-normal">
                                (Optional)
                            </span>
                        </label>

                        <input
                            type="url"
                            value={photoURL}
                            onChange={(e) => setPhotoURL(e.target.value)}
                            placeholder="https://avatar.io/profile.jpg"
                            disabled={loading}
                            className="w-full rounded-xl border border-slate-800 bg-[#070B12] px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-emerald-500 focus:outline-none transition"
                        />

                    </div>

                    {/* Password */}
                    <div>

                        <label className="block text-[11px] font-bold uppercase tracking-widest text-slate-300 mb-1.5">
                            Password
                        </label>

                        <div className="relative">

                            <input
                                type={showPassword ? "text" : "password"}
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                placeholder="••••••••••••"
                                required
                                minLength={8}
                                maxLength={128}
                                autoComplete="new-password"
                                disabled={loading}
                                className="w-full rounded-xl border border-slate-800 bg-[#070B12] px-4 py-3 pr-11 text-sm text-white placeholder:text-slate-500 focus:border-emerald-500 focus:outline-none transition"
                            />

                            <button
                                type="button"
                                onClick={() => setShowPassword((prev) => !prev)}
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

                    {/* Confirm Password */}
                    <div>

                        <label className="block text-[11px] font-bold uppercase tracking-widest text-slate-300 mb-1.5">
                            Confirm Password
                        </label>

                        <div className="relative">

                            <input
                                type={showConfirmPassword ? "text" : "password"}
                                value={confirmPassword}
                                onChange={(e) => setConfirmPassword(e.target.value)}
                                placeholder="••••••••••••"
                                required
                                autoComplete="new-password"
                                disabled={loading}
                                className="w-full rounded-xl border border-slate-800 bg-[#070B12] px-4 py-3 pr-11 text-sm text-white placeholder:text-slate-500 focus:border-emerald-500 focus:outline-none transition"
                            />

                            <button
                                type="button"
                                onClick={() =>
                                    setShowConfirmPassword((prev) => !prev)
                                }
                                aria-label="Toggle confirm password visibility"
                                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white transition cursor-pointer"
                            >
                                {showConfirmPassword ? (
                                    <EyeOff size={18} />
                                ) : (
                                    <Eye size={18} />
                                )}
                            </button>

                        </div>

                    </div>

                    {/* Submit Button */}
                    <button
                        type="submit"
                        disabled={loading}
                        className="mt-2 w-full flex items-center justify-center gap-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 px-5 py-3.5 text-xs sm:text-sm font-black uppercase tracking-wider text-slate-950 transition disabled:opacity-60 cursor-pointer shadow-lg shadow-emerald-500/15"
                    >

                        <Terminal size={17} />

                        {loading
                            ? "INITIALIZING PIPELINE..."
                            : "INITIALIZE SETUP PIPELINE"}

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

                {/* Login Link */}
                <p className="mt-6 text-center text-xs text-slate-400">

                    Already have an account?{" "}

                    <Link
                        href="/login"
                        className="font-bold text-emerald-400 hover:text-emerald-300 hover:underline"
                    >
                        Login
                    </Link>

                </p>

            </div>

        </main>
    );
}
