"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { signIn } from "next-auth/react";
import { motion, AnimatePresence } from "framer-motion";
import {
    Mail,
    Lock,
    Eye,
    EyeOff,
    LogIn,
    Loader2,
    Github,
    Chrome,
    Briefcase,
    CheckCircle2,
    TrendingUp,
    Users,
    Zap,
    ArrowRight,
} from "lucide-react";
import toast from "react-hot-toast";

/* ── Floating stat badge used in left panel ─────────────────── */
const StatBadge = ({
    icon: Icon,
    label,
    value,
    color,
    delay,
    position,
}: {
    icon: React.ElementType;
    label: string;
    value: string;
    color: string;
    delay: number;
    position: string;
}) => (
    <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay, duration: 0.5 }}
        className={`absolute ${position} bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl px-4 py-3 flex items-center gap-3 shadow-xl`}
    >
        <div className={`p-2 rounded-xl ${color}`}>
            <Icon className="h-4 w-4 text-white" />
        </div>
        <div>
            <p className="text-white font-black text-lg leading-none">{value}</p>
            <p className="text-white/60 text-xs mt-0.5">{label}</p>
        </div>
    </motion.div>
);

/* ══════════════════════════════════════════════════════════════
   Page Component
══════════════════════════════════════════════════════════════ */
export default function LoginPage() {
    const router = useRouter();
    const [isLoading, setIsLoading] = useState(false);
    const [showPassword, setShowPassword] = useState(false);
    const [formData, setFormData] = useState({ email: "", password: "" });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) =>
        setFormData((p) => ({ ...p, [e.target.name]: e.target.value }));

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);
        try {
            const result = await signIn("credentials", {
                redirect: false,
                email: formData.email,
                password: formData.password,
            });
            if (result?.error) throw new Error("Invalid email or password.");
            toast.success("Welcome back! 🚀");
            router.push("/dashboard");
            router.refresh();
        } catch (err: any) {
            toast.error(err.message || "Something went wrong.");
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="min-h-[calc(100vh-64px)] flex">

            {/* ════════════════════════════════════════
          LEFT PANEL — Branding
      ════════════════════════════════════════ */}
            <div className="hidden lg:flex flex-col justify-between relative flex-1 overflow-hidden bg-gradient-to-br from-blue-900/40 via-indigo-900/40 to-purple-900/40 border-r border-white/10 p-12">

                {/* Background glow orbs */}
                <div className="absolute inset-0 pointer-events-none">
                    <div className="absolute -top-32 -left-32 w-96 h-96 bg-blue-600/30 rounded-full blur-[100px]" />
                    <div className="absolute -bottom-32 -right-32 w-96 h-96 bg-purple-600/30 rounded-full blur-[100px]" />
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-indigo-600/20 rounded-full blur-[80px]" />
                </div>

                {/* Grid overlay */}
                <div
                    className="absolute inset-0 opacity-5"
                    style={{
                        backgroundImage:
                            "linear-gradient(rgba(255,255,255,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.3) 1px, transparent 1px)",
                        backgroundSize: "40px 40px",
                    }}
                />

                {/* Top — Logo */}
                <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="relative z-10 flex items-center gap-3"
                >
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center shadow-lg">
                        <Briefcase className="h-5 w-5 text-white" />
                    </div>
                    <span className="text-xl font-black text-white tracking-tight">
                        Job<span className="text-blue-400">Portal</span>
                    </span>
                </motion.div>

                {/* Center — Hero Text */}
                <div className="relative z-10 flex-1 flex flex-col justify-center">
                    <motion.p
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.2 }}
                        className="text-blue-400 text-sm font-semibold uppercase tracking-widest mb-4"
                    >
                        Your career, elevated
                    </motion.p>

                    <motion.h2
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.3 }}
                        className="text-4xl xl:text-5xl font-black text-white leading-tight mb-6"
                    >
                        The smarter way
                        <br />
                        to find your{" "}
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">
                            dream job.
                        </span>
                    </motion.h2>

                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.45 }}
                        className="space-y-3"
                    >
                        {[
                            "AI-powered job matching",
                            "ATS resume optimizer",
                            "Direct recruiter messaging",
                            "Real-time interview coaching",
                        ].map((text, i) => (
                            <div key={i} className="flex items-center gap-3">
                                <CheckCircle2 className="h-4 w-4 text-green-400 shrink-0" />
                                <span className="text-white/70 text-sm">{text}</span>
                            </div>
                        ))}
                    </motion.div>
                </div>

                {/* Floating stat badges */}
                <StatBadge
                    icon={Users}
                    label="Active Users"
                    value="50K+"
                    color="bg-blue-500/80"
                    delay={0.6}
                    position="top-[18%] right-8"
                />
                <StatBadge
                    icon={TrendingUp}
                    label="Jobs Posted"
                    value="10K+"
                    color="bg-purple-500/80"
                    delay={0.75}
                    position="bottom-[28%] right-8"
                />
                <StatBadge
                    icon={Zap}
                    label="Placements"
                    value="98%"
                    color="bg-green-500/80"
                    delay={0.9}
                    position="bottom-[14%] left-12"
                />

                {/* Bottom quote */}
                <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 }}
                    className="relative z-10 p-5 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm"
                >
                    <p className="text-white/70 text-sm italic leading-relaxed">
                        &ldquo;I landed my dream role at Stripe in 3 weeks. The AI matching
                        is unreal.&rdquo;
                    </p>
                    <div className="flex items-center gap-3 mt-3">
                        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-xs font-bold text-white">
                            AV
                        </div>
                        <div>
                            <p className="text-white text-xs font-semibold">Aditya Verma</p>
                            <p className="text-white/40 text-xs">SWE · Stripe</p>
                        </div>
                    </div>
                </motion.div>
            </div>

            {/* ════════════════════════════════════════
          RIGHT PANEL — Form
      ════════════════════════════════════════ */}
            <div className="flex-1 flex items-center justify-center px-6 py-10 lg:px-12">
                <motion.div
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="w-full max-w-[420px]"
                >
                    {/* Mobile logo (shown on small screens only) */}
                    <div className="flex items-center gap-2 mb-8 lg:hidden">
                        <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
                            <Briefcase className="h-4 w-4 text-white" />
                        </div>
                        <span className="text-lg font-black text-white">
                            Job<span className="text-blue-400">Portal</span>
                        </span>
                    </div>

                    {/* Heading */}
                    <div className="mb-8">
                        <h1 className="text-3xl font-black text-white tracking-tight">
                            Sign in
                        </h1>
                        <p className="text-gray-400 mt-1 text-sm">
                            New here?{" "}
                            <Link
                                href="/register"
                                className="text-blue-400 hover:text-blue-300 font-semibold transition-colors"
                            >
                                Create a free account →
                            </Link>
                        </p>
                    </div>

                    {/* OAuth */}
                    <div className="grid grid-cols-2 gap-3 mb-6">
                        <motion.button
                            whileHover={{ scale: 1.02, backgroundColor: "rgba(255,255,255,0.1)" }}
                            whileTap={{ scale: 0.97 }}
                            type="button"
                            onClick={() => signIn("google", { callbackUrl: "/dashboard" })}
                            className="flex items-center justify-center gap-2 h-11 px-4 bg-white/5 border border-white/15 rounded-xl text-white text-sm font-medium transition-colors"
                        >
                            <Chrome className="h-4 w-4 text-red-400" />
                            Google
                        </motion.button>
                        <motion.button
                            whileHover={{ scale: 1.02, backgroundColor: "rgba(255,255,255,0.1)" }}
                            whileTap={{ scale: 0.97 }}
                            type="button"
                            onClick={() => signIn("github", { callbackUrl: "/dashboard" })}
                            className="flex items-center justify-center gap-2 h-11 px-4 bg-white/5 border border-white/15 rounded-xl text-white text-sm font-medium transition-colors"
                        >
                            <Github className="h-4 w-4" />
                            GitHub
                        </motion.button>
                    </div>

                    {/* Divider */}
                    <div className="relative my-6">
                        <div className="absolute inset-0 flex items-center">
                            <div className="w-full border-t border-white/10" />
                        </div>
                        <div className="relative flex justify-center">
                            <span className="px-3 text-gray-600 text-xs tracking-wider bg-[#0a0f1e]">
                                OR
                            </span>
                        </div>
                    </div>

                    {/* Email & Password Form */}
                    <form onSubmit={handleSubmit} className="space-y-5">

                        {/* Email */}
                        <div>
                            <label className="block text-sm font-semibold text-gray-300 mb-2">
                                Email address
                            </label>
                            <div className="relative group">
                                <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-500 group-focus-within:text-blue-400 transition-colors pointer-events-none" />
                                <input
                                    type="email"
                                    name="email"
                                    required
                                    autoComplete="email"
                                    placeholder="you@example.com"
                                    value={formData.email}
                                    onChange={handleChange}
                                    className="w-full h-12 bg-white/5 border border-white/10 focus:border-blue-500/70 focus:ring-2 focus:ring-blue-500/20 rounded-xl pl-10 pr-4 text-white placeholder-gray-600 text-sm outline-none transition-all"
                                />
                            </div>
                        </div>

                        {/* Password */}
                        <div>
                            <div className="flex justify-between items-center mb-2">
                                <label className="text-sm font-semibold text-gray-300">
                                    Password
                                </label>
                                <Link
                                    href="#"
                                    className="text-xs text-blue-400 hover:text-blue-300 transition-colors"
                                >
                                    Forgot password?
                                </Link>
                            </div>
                            <div className="relative group">
                                <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-500 group-focus-within:text-blue-400 transition-colors pointer-events-none" />
                                <input
                                    type={showPassword ? "text" : "password"}
                                    name="password"
                                    required
                                    autoComplete="current-password"
                                    placeholder="••••••••"
                                    value={formData.password}
                                    onChange={handleChange}
                                    className="w-full h-12 bg-white/5 border border-white/10 focus:border-blue-500/70 focus:ring-2 focus:ring-blue-500/20 rounded-xl pl-10 pr-12 text-white placeholder-gray-600 text-sm outline-none transition-all"
                                />
                                <button
                                    type="button"
                                    tabIndex={-1}
                                    onClick={() => setShowPassword((v) => !v)}
                                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-300 transition-colors"
                                >
                                    <AnimatePresence mode="wait" initial={false}>
                                        <motion.div
                                            key={showPassword ? "hide" : "show"}
                                            initial={{ opacity: 0, scale: 0.7 }}
                                            animate={{ opacity: 1, scale: 1 }}
                                            exit={{ opacity: 0, scale: 0.7 }}
                                            transition={{ duration: 0.15 }}
                                        >
                                            {showPassword ? (
                                                <EyeOff className="h-4 w-4" />
                                            ) : (
                                                <Eye className="h-4 w-4" />
                                            )}
                                        </motion.div>
                                    </AnimatePresence>
                                </button>
                            </div>
                        </div>

                        {/* Remember me */}
                        <label className="flex items-center gap-2.5 cursor-pointer">
                            <input
                                type="checkbox"
                                className="w-4 h-4 rounded border-white/20 bg-white/5 accent-blue-500"
                            />
                            <span className="text-sm text-gray-400">
                                Remember me for 30 days
                            </span>
                        </label>

                        {/* Submit */}
                        <motion.button
                            type="submit"
                            disabled={isLoading}
                            whileHover={!isLoading ? { scale: 1.015 } : {}}
                            whileTap={!isLoading ? { scale: 0.98 } : {}}
                            className="w-full relative h-12 overflow-hidden rounded-xl font-bold text-white text-sm flex items-center justify-center gap-2 transition-all disabled:opacity-60 disabled:cursor-not-allowed shadow-lg shadow-blue-900/30"
                            style={{
                                background:
                                    "linear-gradient(135deg, #2563eb 0%, #7c3aed 100%)",
                            }}
                        >
                            {/* shimmer */}
                            {!isLoading && (
                                <motion.span
                                    className="absolute inset-0 bg-gradient-to-r from-transparent via-white/15 to-transparent -skew-x-12"
                                    animate={{ x: ["-150%", "150%"] }}
                                    transition={{ repeat: Infinity, duration: 2.5, ease: "linear" }}
                                />
                            )}
                            <AnimatePresence mode="wait" initial={false}>
                                {isLoading ? (
                                    <motion.span
                                        key="loading"
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                        exit={{ opacity: 0 }}
                                        className="flex items-center gap-2"
                                    >
                                        <Loader2 className="h-4 w-4 animate-spin" /> Signing in…
                                    </motion.span>
                                ) : (
                                    <motion.span
                                        key="default"
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                        exit={{ opacity: 0 }}
                                        className="flex items-center gap-2"
                                    >
                                        <LogIn className="h-4 w-4" /> Sign in to Dashboard
                                        <ArrowRight className="h-4 w-4" />
                                    </motion.span>
                                )}
                            </AnimatePresence>
                        </motion.button>
                    </form>

                    {/* Footer */}
                    <p className="text-center text-gray-600 text-xs mt-8">
                        By signing in you agree to our{" "}
                        <Link href="#" className="text-gray-400 hover:text-white transition-colors">
                            Terms
                        </Link>{" "}
                        &amp;{" "}
                        <Link href="#" className="text-gray-400 hover:text-white transition-colors">
                            Privacy Policy
                        </Link>
                        .
                    </p>
                </motion.div>
            </div>
        </div>
    );
}
