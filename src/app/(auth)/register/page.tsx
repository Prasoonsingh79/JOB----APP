"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import Link from "next/link";
import toast from "react-hot-toast";
import { Briefcase, Mail, Lock, User, ArrowRight, Sparkles, Users, Building2 } from "lucide-react";

export default function RegisterPage() {
    const router = useRouter();
    const [loading, setLoading] = useState(false);
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        password: "",
        role: "jobseeker"
    });

    const handleChange = (e: any) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);

        try {
            const res = await fetch('/api/auth/register', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(formData)
            });

            const data = await res.json();

            if (!res.ok) {
                throw new Error(data.error || "Registration failed");
            }

            toast.success("Account created! Please log in.");
            router.push('/login');
        } catch (error: any) {
            toast.error(error.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen animate-gradient-bg bg-gradient-to-br from-slate-900 via-blue-950 to-purple-950 flex">
            {/* Left Side - Branding */}
            <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-blue-600/20 to-purple-600/20 backdrop-blur-sm" />
                <div className="relative z-10 flex flex-col justify-center px-16 text-white">
                    <Link href="/" className="flex items-center gap-3 mb-12 group">
                        <div className="p-3 bg-white/10 rounded-2xl backdrop-blur-md border border-white/20 group-hover:bg-white/20 transition-all">
                            <Briefcase className="h-8 w-8 text-cyan-400" />
                        </div>
                        <span className="text-3xl font-bold bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
                            JobPortal
                        </span>
                    </Link>

                    <h1 className="text-5xl font-extrabold mb-6 leading-tight">
                        Start Your Journey to
                        <span className="block bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400 bg-clip-text text-transparent">
                            Career Success
                        </span>
                    </h1>

                    <p className="text-xl text-gray-300 mb-12 leading-relaxed">
                        Join thousands of professionals finding their dream jobs or hiring top talent on JobPortal.
                    </p>

                    <div className="space-y-4">
                        <div className="flex items-center gap-4 p-4 bg-white/5 backdrop-blur-md rounded-xl border border-white/10">
                            <div className="p-2 bg-green-500/20 rounded-lg">
                                <Sparkles className="h-5 w-5 text-green-400" />
                            </div>
                            <div>
                                <p className="font-semibold">Free to Join</p>
                                <p className="text-sm text-gray-400">No credit card required</p>
                            </div>
                        </div>
                        <div className="flex items-center gap-4 p-4 bg-white/5 backdrop-blur-md rounded-xl border border-white/10">
                            <div className="p-2 bg-blue-500/20 rounded-lg">
                                <Sparkles className="h-5 w-5 text-blue-400" />
                            </div>
                            <div>
                                <p className="font-semibold">Instant Access</p>
                                <p className="text-sm text-gray-400">Start applying immediately</p>
                            </div>
                        </div>
                        <div className="flex items-center gap-4 p-4 bg-white/5 backdrop-blur-md rounded-xl border border-white/10">
                            <div className="p-2 bg-purple-500/20 rounded-lg">
                                <Sparkles className="h-5 w-5 text-purple-400" />
                            </div>
                            <div>
                                <p className="font-semibold">Verified Companies</p>
                                <p className="text-sm text-gray-400">Only trusted employers</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Right Side - Register Form */}
            <div className="w-full lg:w-1/2 flex items-center justify-center p-8">
                <div className="w-full max-w-md">
                    {/* Mobile Logo */}
                    <Link href="/" className="flex lg:hidden items-center gap-3 mb-8 justify-center group">
                        <div className="p-2 bg-white/10 rounded-xl backdrop-blur-md border border-white/20">
                            <Briefcase className="h-6 w-6 text-cyan-400" />
                        </div>
                        <span className="text-2xl font-bold bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
                            JobPortal
                        </span>
                    </Link>

                    <div className="bg-white/10 backdrop-blur-xl rounded-3xl p-8 border border-white/20 shadow-2xl">
                        <div className="mb-8">
                            <h2 className="text-3xl font-bold text-white mb-2">
                                Create an account
                            </h2>
                            <p className="text-gray-400">Join our community of professionals</p>
                        </div>

                        <form onSubmit={handleSubmit} className="space-y-5">
                            {/* Name Input */}
                            <div className="space-y-2">
                                <label className="text-sm font-medium text-gray-300 flex items-center gap-2">
                                    <User className="h-4 w-4" />
                                    Full Name
                                </label>
                                <Input
                                    name="name"
                                    type="text"
                                    required
                                    value={formData.name}
                                    onChange={handleChange}
                                    placeholder="John Doe"
                                    className="w-full bg-white/5 border-white/10 text-white placeholder:text-gray-500 focus:border-blue-400 focus:ring-blue-400/20 h-12 px-4 rounded-xl"
                                />
                            </div>

                            {/* Email Input */}
                            <div className="space-y-2">
                                <label className="text-sm font-medium text-gray-300 flex items-center gap-2">
                                    <Mail className="h-4 w-4" />
                                    Email address
                                </label>
                                <Input
                                    name="email"
                                    type="email"
                                    required
                                    value={formData.email}
                                    onChange={handleChange}
                                    placeholder="you@example.com"
                                    className="w-full bg-white/5 border-white/10 text-white placeholder:text-gray-500 focus:border-blue-400 focus:ring-blue-400/20 h-12 px-4 rounded-xl"
                                />
                            </div>

                            {/* Password Input */}
                            <div className="space-y-2">
                                <label className="text-sm font-medium text-gray-300 flex items-center gap-2">
                                    <Lock className="h-4 w-4" />
                                    Password
                                </label>
                                <Input
                                    name="password"
                                    type="password"
                                    required
                                    value={formData.password}
                                    onChange={handleChange}
                                    placeholder="••••••••"
                                    className="w-full bg-white/5 border-white/10 text-white placeholder:text-gray-500 focus:border-blue-400 focus:ring-blue-400/20 h-12 px-4 rounded-xl"
                                />
                            </div>

                            {/* Role Selection */}
                            <div className="space-y-3">
                                <label className="text-sm font-medium text-gray-300">I am a...</label>
                                <div className="grid grid-cols-2 gap-3">
                                    <button
                                        type="button"
                                        onClick={() => setFormData({ ...formData, role: "jobseeker" })}
                                        className={`p-4 rounded-xl border-2 transition-all ${formData.role === "jobseeker"
                                                ? "border-blue-500 bg-blue-500/10"
                                                : "border-white/10 bg-white/5 hover:bg-white/10"
                                            }`}
                                    >
                                        <Users className={`h-6 w-6 mx-auto mb-2 ${formData.role === "jobseeker" ? "text-blue-400" : "text-gray-400"
                                            }`} />
                                        <p className={`text-sm font-medium ${formData.role === "jobseeker" ? "text-white" : "text-gray-400"
                                            }`}>
                                            Job Seeker
                                        </p>
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => setFormData({ ...formData, role: "recruiter" })}
                                        className={`p-4 rounded-xl border-2 transition-all ${formData.role === "recruiter"
                                                ? "border-purple-500 bg-purple-500/10"
                                                : "border-white/10 bg-white/5 hover:bg-white/10"
                                            }`}
                                    >
                                        <Building2 className={`h-6 w-6 mx-auto mb-2 ${formData.role === "recruiter" ? "text-purple-400" : "text-gray-400"
                                            }`} />
                                        <p className={`text-sm font-medium ${formData.role === "recruiter" ? "text-white" : "text-gray-400"
                                            }`}>
                                            Recruiter
                                        </p>
                                    </button>
                                </div>
                            </div>

                            {/* Sign Up Button */}
                            <Button
                                type="submit"
                                className="w-full h-12 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white font-semibold rounded-xl shadow-lg shadow-blue-500/25 transition-all duration-300 flex items-center justify-center gap-2 group"
                                disabled={loading}
                            >
                                {loading ? (
                                    "Creating Account..."
                                ) : (
                                    <>
                                        Sign Up
                                        <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                                    </>
                                )}
                            </Button>

                            {/* Sign In Link */}
                            <div className="text-center pt-4">
                                <p className="text-gray-400 text-sm">
                                    Already have an account?{' '}
                                    <Link href="/login" className="font-semibold text-blue-400 hover:text-blue-300 transition-colors">
                                        Sign in
                                    </Link>
                                </p>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
}
