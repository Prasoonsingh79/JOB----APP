"use client";

import Link from "next/link";
import { useSession, signOut } from "next-auth/react";
import { Briefcase, User, LogOut, Menu, X, Sparkles } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";

export default function Navbar() {
    const { data: session } = useSession();
    const [isOpen, setIsOpen] = useState(false);

    return (
        <nav className="bg-slate-950/80 backdrop-blur-md border-b border-white/5 sticky top-0 z-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between h-16">
                    <div className="flex items-center">
                        <Link href="/" className="flex-shrink-0 flex items-center gap-2 group">
                            <div className="p-1.5 bg-blue-500/10 rounded-lg group-hover:bg-blue-500/20 transition-colors">
                                <Briefcase className="h-6 w-6 text-blue-400" />
                            </div>
                            <span className="text-xl font-bold bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">JobPortal</span>
                        </Link>
                    </div>

                    <div className="hidden md:flex items-center space-x-8">
                        <Link href="/jobs" className="text-gray-300 hover:text-white transition-colors text-sm font-medium">Find Jobs</Link>
                        <Link href="/jobs/map" className="text-gray-300 hover:text-white transition-colors text-sm font-medium">Jobs Map</Link>
                        <Link href="/preparation" className="text-gray-300 hover:text-white transition-colors text-sm font-medium">Preparation</Link>
                        <Link href="/video-interview" className="text-gray-300 hover:text-white transition-colors text-sm font-medium">Interviews</Link>
                        <Link href="/interview-coach" className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-blue-500/10 text-blue-400 hover:bg-blue-500/20 transition-all text-sm font-semibold border border-blue-500/20">
                            <Sparkles className="h-3.5 w-3.5" />
                            AI Coach
                        </Link>
                        {session && (
                            <Link href="/dashboard" className="text-gray-300 hover:text-white transition-colors text-sm font-medium">Dashboard</Link>
                        )}
                        {session ? (
                            <div className="flex items-center gap-4">
                                {session.user.role === 'recruiter' && (
                                    <Link href="/post-job">
                                        <Button variant="outline" className="border-white/20 text-gray-200 hover:bg-white/10 hover:text-white">Post a Job</Button>
                                    </Link>
                                )}
                                <div className="relative group">
                                    <button className="flex items-center gap-3 text-gray-300 hover:text-white transition-colors">
                                        {session.user.image ? (
                                            <img src={session.user.image} alt="Profile" className="h-8 w-8 rounded-full border border-white/10" />
                                        ) : (
                                            <div className="h-8 w-8 rounded-full bg-white/10 flex items-center justify-center border border-white/10">
                                                <User className="h-4 w-4 text-white" />
                                            </div>
                                        )}
                                        <span className="font-medium text-sm">{session.user.name}</span>
                                    </button>
                                    <div className="absolute right-0 mt-2 w-48 bg-slate-900 border border-white/10 rounded-xl shadow-xl py-1 hidden group-hover:block backdrop-blur-xl">
                                        <Link href="/dashboard" className="block px-4 py-2 text-sm text-gray-300 hover:bg-white/5 hover:text-white">Dashboard</Link>
                                        <Link href="/profile" className="block px-4 py-2 text-sm text-gray-300 hover:bg-white/5 hover:text-white">Profile</Link>
                                        <button onClick={() => signOut()} className="block w-full text-left px-4 py-2 text-sm text-red-400 hover:bg-white/5">Sign Out</button>
                                    </div>
                                </div>
                                <Button
                                    variant="ghost"
                                    size="icon"
                                    onClick={() => signOut()}
                                    className="text-gray-400 hover:text-red-400 hover:bg-white/5 transition-colors hidden md:flex"
                                    title="Sign Out"
                                >
                                    <LogOut className="h-5 w-5" />
                                </Button>
                            </div>
                        ) : (
                            <div className="flex items-center gap-3">
                                <Link href="/login" className="text-gray-300 hover:text-white font-medium text-sm">Log in</Link>
                                <Link href="/register">
                                    <Button className="bg-white/10 hover:bg-white/20 text-white border border-white/10 backdrop-blur-sm">Sign Up</Button>
                                </Link>
                            </div>
                        )}
                    </div>

                    <div className="flex items-center md:hidden">
                        <button onClick={() => setIsOpen(!isOpen)} className="text-gray-300 hover:text-white p-2">
                            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile menu */}
            {isOpen && (
                <div className="md:hidden bg-slate-950/95 border-t border-white/10 backdrop-blur-xl absolute w-full">
                    <div className="px-4 pt-2 pb-6 space-y-2 sm:px-3">
                        <Link href="/jobs" className="block px-3 py-2 rounded-lg text-base font-medium text-gray-300 hover:bg-white/5 hover:text-white">Find Jobs</Link>
                        <Link href="/jobs/map" className="block px-3 py-2 rounded-lg text-base font-medium text-gray-300 hover:bg-white/5 hover:text-white">Jobs Map 📍</Link>
                        <Link href="/preparation" className="block px-3 py-2 rounded-lg text-base font-medium text-gray-300 hover:bg-white/5 hover:text-white">Preparation</Link>
                        <Link href="/video-interview" className="block px-3 py-2 rounded-lg text-base font-medium text-gray-300 hover:bg-white/5 hover:text-white">Video Interviews 🎥</Link>
                        <Link href="/interview-coach" className="block px-3 py-2 rounded-lg text-base font-medium text-blue-400 hover:bg-white/5">AI Interview Coach ✨</Link>
                        {!session && (
                            <>
                                <Link href="/login" className="block px-3 py-2 rounded-lg text-base font-medium text-gray-300 hover:bg-white/5 hover:text-white">Log in</Link>
                                <Link href="/register" className="block px-3 py-2 rounded-lg text-base font-medium text-blue-400 hover:bg-white/5">Sign Up</Link>
                            </>
                        )}
                        {session && (
                            <>
                                <div className="px-3 py-2 text-xs font-semibold text-gray-500 uppercase tracking-wider">Account</div>
                                <Link href="/dashboard" className="block px-3 py-2 rounded-lg text-base font-medium text-gray-300 hover:bg-white/5 hover:text-white">Dashboard</Link>
                                <Link href="/profile" className="block px-3 py-2 rounded-lg text-base font-medium text-gray-300 hover:bg-white/5 hover:text-white">Profile</Link>
                                <button onClick={() => signOut()} className="block w-full text-left px-3 py-2 rounded-lg text-base font-medium text-red-400 hover:bg-white/5">Sign Out</button>
                            </>
                        )}
                    </div>
                </div>
            )}
        </nav>
    );
}
