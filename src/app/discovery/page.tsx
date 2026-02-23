"use client";

import { useState, useEffect } from "react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import {
    Search,
    MapPin,
    User,
    MessageSquare,
    Mail,
    Phone,
    Briefcase,
    SearchCode,
    Loader2,
    Filter,
    Calendar,
    Send,
    CheckCircle2,
    Globe2,
    Plus
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import toast from "react-hot-toast";
import Link from "next/link";

export default function DiscoveryPage() {
    const { data: session, status } = useSession();
    const router = useRouter();
    const [talent, setTalent] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState("");
    const [inviteModal, setInviteModal] = useState<{ open: boolean, talent: any | null }>({
        open: false,
        talent: null
    });
    const [inviteMessage, setInviteMessage] = useState("");
    const [sendingInvite, setSendingInvite] = useState(false);

    // External Outreach State
    const [externalModal, setExternalModal] = useState(false);
    const [externalData, setExternalData] = useState({
        name: "",
        email: "",
        phoneNumber: "",
        message: ""
    });
    const [sendingExternal, setSendingExternal] = useState(false);

    useEffect(() => {
        if (status === "unauthenticated") router.push("/login");
        if (session && session.user.role !== 'recruiter' && session.user.role !== 'admin') {
            toast.error("Discovery is for recruiters only");
            router.push("/dashboard");
        }
    }, [status, session]);

    useEffect(() => {
        const fetchTalent = async () => {
            try {
                const res = await fetch('/api/recruiter/talent');
                if (res.ok) {
                    const data = await res.json();
                    setTalent(data);
                }
            } catch (error) {
                toast.error("Failed to load talent pool");
            } finally {
                setLoading(false);
            }
        };

        if (status === "authenticated") fetchTalent();
    }, [status]);

    const handleSendInvite = async () => {
        if (!inviteModal.talent || !inviteMessage) return;
        setSendingInvite(true);
        try {
            const res = await fetch("/api/messages", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    receiverId: inviteModal.talent._id,
                    content: inviteMessage,
                    type: "interview" // This triggers our multi-channel SMS/Email dispatch!
                })
            });

            if (res.ok) {
                toast.success(`Invite sent successfully to ${inviteModal.talent.name}'s real devices!`);
                setInviteModal({ open: false, talent: null });
                setInviteMessage("");
            } else {
                toast.error("Failed to dispatch invite");
            }
        } catch (error) {
            toast.error("An error occurred");
        } finally {
            setSendingInvite(false);
        }
    };

    const handleSendExternal = async () => {
        if (!externalData.email || !externalData.phoneNumber || !externalData.message) {
            toast.error("Please fill in email, phone and message");
            return;
        }
        setSendingExternal(true);
        try {
            const res = await fetch("/api/dispatch/external", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(externalData)
            });

            if (res.ok) {
                toast.success(`External dispatch successful to ${externalData.name || 'recipient'}'s real devices!`);
                setExternalModal(false);
                setExternalData({ name: "", email: "", phoneNumber: "", message: "" });
            } else {
                toast.error("Failed to dispatch external message");
            }
        } catch (error) {
            toast.error("An error occurred during global dispatch");
        } finally {
            setSendingExternal(false);
        }
    };

    const openInvite = (person: any) => {
        setInviteModal({ open: true, talent: person });
        setInviteMessage(`Hi ${person.name}, I saw your profile and would love to discuss a potential job role with you. Are you available for a quick interview?`);
    };

    if (loading) {
        return (
            <div className="flex flex-col items-center justify-center h-screen bg-[#05060f]">
                <Loader2 className="h-10 w-10 text-blue-500 animate-spin mb-4" />
                <p className="text-blue-400 font-bold uppercase tracking-widest text-sm">Searching Global Talent Pool...</p>
            </div>
        );
    }

    const filteredTalent = talent.filter(t =>
        t.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        t.skills?.some((s: string) => s.toLowerCase().includes(searchTerm.toLowerCase()))
    );

    return (
        <div className="min-h-screen bg-[#05060f] text-white">
            {/* Nav Header */}
            <header className="border-b border-white/10 bg-slate-900/40 backdrop-blur-xl sticky top-0 z-50">
                <div className="max-w-7xl mx-auto px-4 h-20 flex items-center justify-between">
                    <div className="flex items-center gap-4">
                        <Link href="/dashboard" className="p-2 hover:bg-white/5 rounded-full text-gray-400">
                            <User className="h-5 w-5" />
                        </Link>
                        <h1 className="text-xl font-bold bg-gradient-to-r from-blue-400 to-indigo-400 bg-clip-text text-transparent italic tracking-tight">TalentPulse Discovery</h1>
                    </div>
                    <div className="relative w-96">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-500" />
                        <Input
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            placeholder="Search by name, skills, or role..."
                            className="bg-white/5 border-white/10 rounded-full pl-10 focus-visible:ring-blue-500 h-10"
                        />
                    </div>
                    <div className="flex items-center gap-3">
                        <Button
                            onClick={() => setExternalModal(true)}
                            className="bg-blue-600 hover:bg-blue-500 rounded-full px-6 h-10 gap-2 shadow-lg shadow-blue-500/20 font-bold"
                        >
                            <Plus className="h-4 w-4" /> Global Outreach
                        </Button>
                        <Button variant="ghost" className="text-gray-400 hover:text-white gap-2">
                            <Filter className="h-4 w-4" /> Filters
                        </Button>
                    </div>
                </div>
            </header>

            <main className="max-w-7xl mx-auto px-4 py-12">
                <div className="flex justify-between items-end mb-10">
                    <div>
                        <h2 className="text-3xl font-black tracking-tight mb-2 uppercase">Explore Global Talent</h2>
                        <p className="text-gray-500 flex items-center gap-2">
                            <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
                            {filteredTalent.length} Active Candidates currently open for roles
                        </p>
                    </div>
                </div>

                {/* Talent Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {filteredTalent.map((person) => (
                        <div key={person._id} className="group relative bg-slate-900/50 backdrop-blur-md rounded-3xl border border-white/10 p-6 hover:border-blue-500/50 transition-all duration-500 overflow-hidden">
                            {/* Glow Effect */}
                            <div className="absolute inset-0 bg-gradient-to-br from-blue-600/5 to-purple-600/5 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />

                            <div className="flex justify-between items-start mb-6">
                                <div className="relative">
                                    <div className="w-20 h-20 rounded-2xl bg-slate-800 border border-white/10 flex items-center justify-center overflow-hidden">
                                        {person.image ? (
                                            <img src={person.image} alt={person.name} className="w-full h-full object-cover" />
                                        ) : (
                                            <User className="h-8 w-8 text-gray-600" />
                                        )}
                                    </div>
                                    <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-green-500 border-4 border-[#05060f] rounded-full" />
                                </div>
                                <div className="flex flex-col gap-2">
                                    <span className="text-[10px] font-bold bg-white/5 text-gray-400 px-2 py-1 rounded uppercase tracking-widest border border-white/10">Full Stack</span>
                                    <span className="text-[10px] font-bold bg-blue-500/10 text-blue-400 px-2 py-1 rounded uppercase tracking-widest border border-blue-500/10">Verified</span>
                                </div>
                            </div>

                            <div className="mb-6">
                                <h3 className="text-xl font-bold text-white group-hover:text-blue-400 transition-colors mb-1">{person.name}</h3>
                                <div className="flex items-center gap-2 text-xs text-gray-500">
                                    <MapPin className="h-3 w-3" /> {person.location || "Remote"}
                                </div>
                            </div>

                            {/* Contact Previews */}
                            <div className="grid grid-cols-2 gap-3 mb-8">
                                <div className="bg-white/5 p-3 rounded-2xl border border-white/5 flex flex-col items-center text-center">
                                    <Mail className="h-4 w-4 text-blue-400 mb-2" />
                                    <span className="text-[10px] text-gray-500 uppercase font-bold">Real Email</span>
                                    <span className="text-[10px] text-white truncate w-full">{person.email}</span>
                                </div>
                                <div className="bg-white/5 p-3 rounded-2xl border border-white/5 flex flex-col items-center text-center">
                                    <Phone className="h-4 w-4 text-green-400 mb-2" />
                                    <span className="text-[10px] text-gray-500 uppercase font-bold">Real Number</span>
                                    <span className="text-[10px] text-white truncate w-full">{person.phoneNumber || "Verified"}</span>
                                </div>
                            </div>

                            {/* Skills Tags */}
                            <div className="flex flex-wrap gap-2 mb-8">
                                {(person.skills || ["React", "Node.js", "AI"]).slice(0, 3).map((skill: string) => (
                                    <span key={skill} className="text-[10px] font-medium text-gray-400 bg-white/5 px-2 py-1 rounded-md border border-white/5">
                                        {skill}
                                    </span>
                                ))}
                                {person.skills?.length > 3 && <span className="text-[10px] text-gray-600">+{person.skills.length - 3}</span>}
                            </div>

                            {/* Action Buttons */}
                            <div className="flex gap-2">
                                <Button
                                    onClick={() => openInvite(person)}
                                    className="flex-1 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 border-none h-11 rounded-xl font-bold text-xs gap-2 shadow-lg shadow-blue-500/20"
                                >
                                    <Send className="h-4 w-4" /> Send Job Role
                                </Button>
                                <Button
                                    variant="outline"
                                    className="border-white/10 bg-white/5 hover:bg-white/10 h-11 w-11 p-0 rounded-xl"
                                    onClick={() => router.push(`/messages?contactId=${person._id}`)}
                                >
                                    <MessageSquare className="h-4 w-4" />
                                </Button>
                            </div>
                        </div>
                    ))}
                </div>
            </main>

            {/* Invite Modal */}
            {inviteModal.open && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
                    <div className="absolute inset-0 bg-black/80 backdrop-blur-md" onClick={() => setInviteModal({ open: false, talent: null })} />
                    <div className="relative bg-[#0a0c1a] border border-white/10 rounded-[40px] w-full max-w-lg p-8 shadow-2xl overflow-hidden">
                        <div className="absolute top-0 right-0 w-32 h-32 bg-blue-600/20 blur-[100px]" />

                        <div className="flex items-center gap-4 mb-8">
                            <div className="w-16 h-16 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center overflow-hidden">
                                {inviteModal.talent.image ? <img src={inviteModal.talent.image} alt="" className="w-full h-full object-cover" /> : <User className="h-8 w-8" />}
                            </div>
                            <div>
                                <h3 className="text-2xl font-black">Direct Dispatch</h3>
                                <p className="text-gray-500 text-sm">Send official job role via SMS & Email to {inviteModal.talent.name}</p>
                            </div>
                        </div>

                        <div className="space-y-6">
                            <div className="bg-blue-500/5 p-4 rounded-3xl border border-blue-500/10">
                                <p className="text-[10px] font-bold text-blue-400 uppercase tracking-widest mb-2 flex items-center gap-2">
                                    <Calendar className="h-3 w-3" /> Guaranteed Reach
                                </p>
                                <p className="text-xs text-gray-400">
                                    This message will be sent instantly to their **real-world mobile number** and **primary email address**.
                                </p>
                            </div>

                            <div>
                                <label className="text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-2 block">Your Message</label>
                                <textarea
                                    value={inviteMessage}
                                    onChange={(e) => setInviteMessage(e.target.value)}
                                    rows={5}
                                    className="w-full bg-slate-900 border border-white/10 rounded-2xl p-4 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all text-white"
                                />
                            </div>

                            <div className="flex gap-3">
                                <Button
                                    className="flex-1 bg-blue-600 hover:bg-blue-500 h-14 rounded-2xl font-bold flex items-center justify-center gap-2"
                                    onClick={handleSendInvite}
                                    disabled={sendingInvite}
                                >
                                    {sendingInvite ? <Loader2 className="h-5 w-5 animate-spin" /> : (
                                        <>
                                            <Send className="h-5 w-5" /> Dispatch Now
                                        </>
                                    )}
                                </Button>
                                <Button
                                    variant="ghost"
                                    className="h-14 rounded-2xl px-6 text-gray-500 hover:text-white"
                                    onClick={() => setInviteModal({ open: false, talent: null })}
                                >
                                    Cancel
                                </Button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
            {/* External Outreach Modal */}
            {externalModal && (
                <div className="fixed inset-0 z-[110] flex items-center justify-center p-4">
                    <div className="absolute inset-0 bg-black/90 backdrop-blur-xl" onClick={() => setExternalModal(false)} />
                    <div className="relative bg-[#0a0c1a] border border-white/10 rounded-[40px] w-full max-w-xl p-10 shadow-2xl overflow-hidden">
                        <div className="absolute top-0 right-0 w-48 h-48 bg-blue-600/30 blur-[120px]" />
                        <div className="absolute bottom-0 left-0 w-32 h-32 bg-purple-600/20 blur-[100px]" />

                        <div className="mb-8">
                            <h3 className="text-3xl font-black mb-2 flex items-center gap-3">
                                <Globe2 className="h-8 w-8 text-blue-400" /> Global Outreach
                            </h3>
                            <p className="text-gray-500">Reach any person in the real-world by manually entering their details.</p>
                        </div>

                        <div className="space-y-6">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                    <label className="text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-2 block px-2">Full Name</label>
                                    <Input
                                        value={externalData.name}
                                        onChange={(e) => setExternalData({ ...externalData, name: e.target.value })}
                                        placeholder="e.g. John Doe"
                                        className="bg-white/5 border-white/10 rounded-2xl h-12 focus-visible:ring-blue-500"
                                    />
                                </div>
                                <div>
                                    <label className="text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-2 block px-2">Primary Email</label>
                                    <Input
                                        value={externalData.email}
                                        onChange={(e) => setExternalData({ ...externalData, email: e.target.value })}
                                        placeholder="john@example.com"
                                        type="email"
                                        className="bg-white/5 border-white/10 rounded-2xl h-12 focus-visible:ring-blue-500"
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-2 block px-2">Mobile Number (with country code)</label>
                                <Input
                                    value={externalData.phoneNumber}
                                    onChange={(e) => setExternalData({ ...externalData, phoneNumber: e.target.value })}
                                    placeholder="+91 80529XXXXX"
                                    className="bg-white/5 border-white/10 rounded-2xl h-12 focus-visible:ring-blue-500"
                                />
                            </div>

                            <div>
                                <label className="text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-2 block px-2">Job Role Details / Message</label>
                                <textarea
                                    value={externalData.message}
                                    onChange={(e) => setExternalData({ ...externalData, message: e.target.value })}
                                    rows={4}
                                    placeholder="Enter the job description or a custom outreach message..."
                                    className="w-full bg-white/5 border border-white/10 rounded-3xl p-5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all text-white"
                                />
                            </div>

                            <div className="pt-4 flex gap-4">
                                <Button
                                    className="flex-1 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 h-14 rounded-2xl font-black text-sm flex items-center justify-center gap-3 shadow-xl shadow-blue-500/20"
                                    onClick={handleSendExternal}
                                    disabled={sendingExternal}
                                >
                                    {sendingExternal ? <Loader2 className="h-5 w-5 animate-spin" /> : (
                                        <>
                                            <Send className="h-5 w-5" /> Global Dispatch Now
                                        </>
                                    )}
                                </Button>
                                <Button
                                    variant="ghost"
                                    className="h-14 rounded-2xl px-8 text-gray-500 hover:text-white bg-white/5"
                                    onClick={() => setExternalModal(false)}
                                >
                                    Cancel
                                </Button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
