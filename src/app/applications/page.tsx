"use client";

import { useSession } from "next-auth/react";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Loader2, Briefcase, MapPin, Calendar, CheckCircle, XCircle, Clock, Filter, Search, MoreHorizontal } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import Link from "next/link";
import toast from "react-hot-toast";

export default function ApplicationsPage() {
    const { data: session, status } = useSession();
    const router = useRouter();
    const [applications, setApplications] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [filter, setFilter] = useState("all");
    const [searchTerm, setSearchTerm] = useState("");

    useEffect(() => {
        if (status === "unauthenticated") {
            router.push("/login");
        }
    }, [status, router]);

    useEffect(() => {
        const fetchApplications = async () => {
            if (session?.user) {
                try {
                    const res = await fetch('/api/applications');
                    if (res.ok) {
                        const data = await res.json();
                        setApplications(data);
                    } else {
                        toast.error("Failed to load applications");
                    }
                } catch (error) {
                    console.error("Error fetching applications:", error);
                    toast.error("Something went wrong");
                } finally {
                    setLoading(false);
                }
            }
        };

        if (status === "authenticated") {
            fetchApplications();
        }
    }, [session, status]);

    if (status === "loading" || loading) {
        return (
            <div className="flex justify-center items-center h-screen bg-[#0f172a]">
                <Loader2 className="animate-spin h-10 w-10 text-blue-500" />
            </div>
        );
    }

    // Filter Logic
    const filteredApps = applications.filter(app => {
        const matchesStatus = filter === "all" || app.status === filter;
        const matchesSearch = app.jobId?.title?.toLowerCase().includes(searchTerm.toLowerCase()) ||
            app.jobId?.companyId?.name?.toLowerCase().includes(searchTerm.toLowerCase());
        return matchesStatus && matchesSearch;
    });

    return (
        <div className="min-h-screen bg-[#0f172a] text-white p-6 lg:p-10 font-sans">
            <div className="max-w-6xl mx-auto space-y-8">

                {/* Header */}
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                    <div>
                        <h1 className="text-3xl font-bold">My Applications</h1>
                        <p className="text-gray-400 mt-1">Track and manage your job applications.</p>
                    </div>
                    <Link href="/jobs">
                        <Button className="bg-blue-600 hover:bg-blue-500 text-white">
                            Browse More Jobs
                        </Button>
                    </Link>
                </div>

                {/* Filters & Search */}
                <div className="bg-slate-900/50 backdrop-blur-md border border-white/10 rounded-xl p-4 flex flex-col md:flex-row gap-4 justify-between items-center">
                    <div className="relative w-full md:w-96">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-500" />
                        <Input
                            placeholder="Search by job title or company..."
                            className="pl-10 bg-slate-800 text-white border-white/10 focus-visible:ring-blue-500"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>
                    <div className="flex bg-slate-800/50 rounded-lg p-1 border border-white/5 w-full md:w-auto">
                        {["all", "applied", "interview", "rejected", "selected"].map((status) => (
                            <button
                                key={status}
                                onClick={() => setFilter(status)}
                                className={`flex-1 px-4 py-2 text-sm font-medium rounded-md transition-all capitalize
                                    ${filter === status ? 'bg-blue-600 text-white shadow-lg' : 'text-gray-400 hover:text-white hover:bg-white/5'}`}
                            >
                                {status}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Applications List */}
                <div className="grid gap-4">
                    {filteredApps.length > 0 ? (
                        filteredApps.map((app) => (
                            <div key={app._id} className="bg-slate-900/50 backdrop-blur-md border border-white/10 rounded-xl p-6 hover:border-blue-500/30 transition-all group">
                                <div className="flex flex-col md:flex-row justify-between gap-6">
                                    <div className="flex gap-4">
                                        <div className="w-16 h-16 bg-white/5 rounded-xl flex items-center justify-center border border-white/10 shrink-0">
                                            {app.jobId?.companyId?.logo ? (
                                                <img src={app.jobId.companyId.logo} alt={app.jobId.companyId.name} className="w-full h-full object-contain rounded-xl" />
                                            ) : (
                                                <Briefcase className="h-8 w-8 text-gray-500" />
                                            )}
                                        </div>
                                        <div>
                                            <h3 className="text-xl font-bold text-white group-hover:text-blue-400 transition-colors">{app.jobId?.title || "Unknown Role"}</h3>
                                            <p className="text-gray-400 font-medium">{app.jobId?.companyId?.name || "Unknown Company"}</p>
                                            <div className="flex flex-wrap gap-4 mt-2 text-sm text-gray-500">
                                                <span className="flex items-center gap-1"><MapPin className="h-3 w-3" /> {app.jobId?.location || "Remote"}</span>
                                                <span className="flex items-center gap-1"><Calendar className="h-3 w-3" /> Applied: {new Date(app.createdAt).toLocaleDateString()}</span>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="flex flex-col md:items-end justify-between gap-4">
                                        <div className={`px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider inline-flex items-center gap-2 w-fit
                                            ${app.status === 'selected' ? 'bg-green-500/10 text-green-400 border border-green-500/20' :
                                                app.status === 'rejected' ? 'bg-red-500/10 text-red-400 border border-red-500/20' :
                                                    app.status === 'interview' ? 'bg-purple-500/10 text-purple-400 border border-purple-500/20' :
                                                        'bg-yellow-500/10 text-yellow-400 border border-yellow-500/20'}`}>
                                            {app.status === 'selected' && <CheckCircle className="h-3 w-3" />}
                                            {app.status === 'rejected' && <XCircle className="h-3 w-3" />}
                                            {app.status === 'interview' && <Clock className="h-3 w-3" />}
                                            {app.status === 'applied' && <Clock className="h-3 w-3" />}
                                            {app.status}
                                        </div>

                                        <div className="flex gap-2">
                                            <Link href={`/jobs/${app.jobId?._id}`}>
                                                <Button variant="outline" size="sm" className="border-white/10 hover:bg-white/10 hover:text-white text-gray-400">
                                                    View Job
                                                </Button>
                                            </Link>
                                            <Button variant="ghost" size="icon" className="text-gray-400 hover:text-white">
                                                <MoreHorizontal className="h-5 w-5" />
                                            </Button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))
                    ) : (
                        <div className="text-center py-20 bg-slate-900/30 rounded-xl border border-white/5 border-dashed">
                            <div className="w-16 h-16 bg-white/5 rounded-full flex items-center justify-center mx-auto mb-4">
                                <Briefcase className="h-8 w-8 text-gray-600" />
                            </div>
                            <h3 className="text-lg font-bold text-white mb-2">No applications found</h3>
                            <p className="text-gray-400 mb-6 max-w-sm mx-auto">
                                {searchTerm || filter !== 'all' ? "Try adjusting your search or filters to find what you're looking for." : "You haven't applied to any jobs yet. Start exploring opportunities!"}
                            </p>
                            <Link href="/jobs">
                                <Button className="bg-blue-600 hover:bg-blue-500 text-white">
                                    Start Applying
                                </Button>
                            </Link>
                        </div>
                    )}
                </div>

            </div>
        </div>
    );
}
