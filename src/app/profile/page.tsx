"use client";

import { useSession } from "next-auth/react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { User, Mail, Briefcase, MapPin, Link as LinkIcon, Edit3 } from "lucide-react";

export default function ProfilePage() {
    const { data: session } = useSession();

    if (!session) return <div className="min-h-screen bg-[#0f172a] text-white flex items-center justify-center">Please log in to view profile.</div>;

    return (
        <div className="min-h-screen bg-[#0f172a] text-white p-6 lg:p-10 font-sans">
            <div className="max-w-4xl mx-auto space-y-8">

                {/* Header */}
                <div className="flex justify-between items-center">
                    <h1 className="text-3xl font-bold">My Profile</h1>
                    <Button variant="outline" className="border-white/20 text-gray-300 hover:bg-white/10 hover:text-white gap-2">
                        <Edit3 className="h-4 w-4" /> Edit Profile
                    </Button>
                </div>

                {/* Profile Card */}
                <div className="bg-slate-900/50 backdrop-blur-md rounded-2xl p-8 border border-white/10 shadow-xl relative overflow-hidden">
                    {/* Background decorations */}
                    <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl -mr-16 -mt-16 pointer-events-none"></div>

                    <div className="flex flex-col md:flex-row items-center md:items-start gap-8 relative z-10">
                        {/* Avatar */}
                        <div className="shrink-0">
                            <div className="h-32 w-32 rounded-full bg-slate-800 border-4 border-slate-700 overflow-hidden shadow-lg flex items-center justify-center group relative">
                                {session.user.image ? (
                                    <img src={session.user.image} className="h-full w-full object-cover" alt={session.user.name || "User"} />
                                ) : (
                                    <User className="h-12 w-12 text-gray-500" />
                                )}
                                <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity cursor-pointer">
                                    <span className="text-xs font-semibold">Change</span>
                                </div>
                            </div>
                        </div>

                        {/* Info */}
                        <div className="flex-1 text-center md:text-left space-y-4">
                            <div>
                                <h2 className="text-2xl font-bold text-white">{session.user.name}</h2>
                                <p className="text-gray-400 flex items-center justify-center md:justify-start gap-2 mt-1">
                                    <Mail className="h-4 w-4" /> {session.user.email}
                                </p>
                            </div>

                            <div className="flex flex-wrap justify-center md:justify-start gap-3">
                                <span className="px-3 py-1 bg-blue-500/10 text-blue-400 rounded-full text-xs font-semibold uppercase tracking-wider border border-blue-500/20">
                                    {session.user.role}
                                </span>
                                <span className="px-3 py-1 bg-white/5 text-gray-300 rounded-full text-xs font-medium border border-white/10 flex items-center gap-1">
                                    <MapPin className="h-3 w-3" /> Remote / Global
                                </span>
                            </div>

                            <div className="pt-4 border-t border-white/10 grid grid-cols-1 md:grid-cols-2 gap-6 w-full">
                                <div>
                                    <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2 block">Skills</label>
                                    <div className="flex flex-wrap gap-2">
                                        {["React", "Next.js", "TypeScript"].map((skill) => (
                                            <span key={skill} className="bg-slate-800 text-gray-300 px-2 py-1 rounded text-xs border border-white/5">{skill}</span>
                                        ))}
                                    </div>
                                </div>
                                <div>
                                    <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2 block">Portfolio</label>
                                    <a href="#" className="text-sm text-blue-400 hover:underline flex items-center gap-1">
                                        <LinkIcon className="h-3 w-3" /> github.com/{session.user.name?.split(' ')[0].toLowerCase()}
                                    </a>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Additional Sections Placeholder */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="bg-slate-900/50 rounded-2xl p-6 border border-white/10">
                        <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                            <Briefcase className="h-5 w-5 text-purple-400" /> Work Experience
                        </h3>
                        <div className="text-center py-8 text-gray-500 border-2 border-dashed border-white/10 rounded-xl hover:bg-white/5 transition-colors cursor-pointer">
                            + Add Experience
                        </div>
                    </div>

                    <div className="bg-slate-900/50 rounded-2xl p-6 border border-white/10">
                        <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                            <Briefcase className="h-5 w-5 text-green-400" /> Education
                        </h3>
                        <div className="text-center py-8 text-gray-500 border-2 border-dashed border-white/10 rounded-xl hover:bg-white/5 transition-colors cursor-pointer">
                            + Add Education
                        </div>
                    </div>
                </div>

            </div>
        </div>
    );
}
