"use client";

import { useState, useEffect } from "react";
import { User as UserIcon, Mail, Briefcase, MapPin, Link as LinkIcon, Edit3, Save, X, Phone, Loader2 } from "lucide-react";
import toast from "react-hot-toast";
import { useSession } from "next-auth/react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function ProfilePage() {
    const { data: session, update } = useSession();
    const [isEditing, setIsEditing] = useState(false);
    const [loading, setLoading] = useState(false);
    const [profileData, setProfileData] = useState<any>({
        name: "",
        email: "",
        phoneNumber: "",
        location: "",
        skills: []
    });

    useEffect(() => {
        if (session?.user) {
            // Fetch the full user object to get phone and other fields not in session
            fetchProfile();
        }
    }, [session]);

    const fetchProfile = async () => {
        try {
            const res = await fetch('/api/messages/contacts'); // We can use this or create a specific profile GET
            // For now, let's just use the session data and supplement
            setProfileData({
                name: session?.user?.name || "",
                email: session?.user?.email || "",
                phoneNumber: (session?.user as any)?.phoneNumber || "",
                location: (session?.user as any)?.location || "Remote",
                skills: (session?.user as any)?.skills || ["React", "Next.js"]
            });
        } catch (err) { }
    };

    const handleSave = async () => {
        setLoading(true);
        try {
            const res = await fetch('/api/profile', {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(profileData)
            });
            if (res.ok) {
                toast.success("Profile updated successfully!");
                setIsEditing(false);
                update(); // Refresh session
            } else {
                toast.error("Failed to update profile");
            }
        } catch (error) {
            toast.error("An error occurred");
        } finally {
            setLoading(false);
        }
    };

    if (!session) return <div className="min-h-screen bg-[#0f172a] text-white flex items-center justify-center">Please log in to view profile.</div>;

    return (
        <div className="min-h-screen bg-[#0f172a] text-white p-6 lg:p-10 font-sans">
            <div className="max-w-4xl mx-auto space-y-8">

                {/* Header */}
                <div className="flex justify-between items-center">
                    <h1 className="text-3xl font-bold">Account Settings</h1>
                    {!isEditing ? (
                        <Button
                            onClick={() => setIsEditing(true)}
                            variant="outline"
                            className="border-white/20 text-gray-300 hover:bg-white/10 hover:text-white gap-2 rounded-full"
                        >
                            <Edit3 className="h-4 w-4" /> Edit Details
                        </Button>
                    ) : (
                        <div className="flex gap-2">
                            <Button
                                onClick={() => setIsEditing(false)}
                                variant="ghost"
                                className="text-gray-400 hover:text-white gap-2"
                            >
                                <X className="h-4 w-4" /> Cancel
                            </Button>
                            <Button
                                onClick={handleSave}
                                disabled={loading}
                                className="bg-blue-600 hover:bg-blue-500 text-white gap-2 px-6 rounded-full"
                            >
                                {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
                                Save Changes
                            </Button>
                        </div>
                    )}
                </div>

                {/* Profile Card */}
                <div className="bg-slate-900/50 backdrop-blur-md rounded-3xl p-8 border border-white/10 shadow-2xl relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-80 h-80 bg-blue-500/10 rounded-full blur-[120px] -mr-20 -mt-20 pointer-events-none"></div>

                    <div className="flex flex-col md:flex-row items-center md:items-start gap-10 relative z-10">
                        {/* Avatar */}
                        <div className="shrink-0">
                            <div className="h-40 w-40 rounded-3xl bg-slate-800 border-4 border-slate-700/50 overflow-hidden shadow-2xl flex items-center justify-center group relative transform rotate-3 hover:rotate-0 transition-transform duration-500">
                                {session.user.image ? (
                                    <img src={session.user.image} className="h-full w-full object-cover" alt="" />
                                ) : (
                                    <UserIcon className="h-16 w-16 text-gray-600" />
                                )}
                                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity cursor-pointer backdrop-blur-sm">
                                    <span className="text-xs font-bold uppercase tracking-widest text-white">Change Photo</span>
                                </div>
                            </div>
                        </div>

                        {/* Info Form */}
                        <div className="flex-1 w-full space-y-6">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label className="text-[10px] font-bold text-gray-500 uppercase tracking-[0.2em]">Full Name</label>
                                    {isEditing ? (
                                        <Input
                                            value={profileData.name}
                                            onChange={(e) => setProfileData({ ...profileData, name: e.target.value })}
                                            className="bg-white/5 border-white/10 rounded-xl h-12 focus:ring-blue-500"
                                        />
                                    ) : (
                                        <h2 className="text-3xl font-black text-white">{profileData.name}</h2>
                                    )}
                                </div>

                                <div className="space-y-2">
                                    <label className="text-[10px] font-bold text-gray-500 uppercase tracking-[0.2em]">Email Address</label>
                                    {isEditing ? (
                                        <Input
                                            value={profileData.email}
                                            onChange={(e) => setProfileData({ ...profileData, email: e.target.value })}
                                            className="bg-white/5 border-white/10 rounded-xl h-12"
                                        />
                                    ) : (
                                        <div className="flex items-center gap-3 text-blue-400 font-medium h-12">
                                            <div className="p-2 bg-blue-500/10 rounded-lg"><Mail className="h-4 w-4" /></div>
                                            {profileData.email}
                                        </div>
                                    )}
                                </div>

                                <div className="space-y-2">
                                    <label className="text-[10px] font-bold text-gray-500 uppercase tracking-[0.2em]">Real World Mobile</label>
                                    {isEditing ? (
                                        <Input
                                            placeholder="+91 8052968779"
                                            value={profileData.phoneNumber}
                                            onChange={(e) => setProfileData({ ...profileData, phoneNumber: e.target.value })}
                                            className="bg-white/5 border-white/10 rounded-xl h-12"
                                        />
                                    ) : (
                                        <div className="flex items-center gap-3 text-green-400 font-medium h-12">
                                            <div className="p-2 bg-green-500/10 rounded-lg"><Phone className="h-4 w-4" /></div>
                                            {profileData.phoneNumber || "No number set"}
                                        </div>
                                    )}
                                </div>

                                <div className="space-y-2">
                                    <label className="text-[10px] font-bold text-gray-500 uppercase tracking-[0.2em]">Work Location</label>
                                    {isEditing ? (
                                        <Input
                                            value={profileData.location}
                                            onChange={(e) => setProfileData({ ...profileData, location: e.target.value })}
                                            className="bg-white/5 border-white/10 rounded-xl h-12"
                                        />
                                    ) : (
                                        <div className="flex items-center gap-3 text-gray-300 font-medium h-12">
                                            <div className="p-2 bg-white/10 rounded-lg"><MapPin className="h-4 w-4" /></div>
                                            {profileData.location}
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Additional Stats */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {[
                        { label: "Profile Views", value: "1,280", trend: "+12%" },
                        { label: "Search Appearances", value: "420", trend: "+5%" },
                        { label: "Application Success", value: "84%", trend: "High" }
                    ].map((stat, i) => (
                        <div key={i} className="bg-slate-900 border border-white/10 p-6 rounded-3xl">
                            <p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-1">{stat.label}</p>
                            <div className="flex items-end gap-2">
                                <span className="text-3xl font-bold">{stat.value}</span>
                                <span className="text-xs text-green-400 mb-1 font-bold">{stat.trend}</span>
                            </div>
                        </div>
                    ))}
                </div>

            </div>
        </div>
    );
}

