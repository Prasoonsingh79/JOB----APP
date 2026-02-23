"use client";

import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import {
    LayoutDashboard,
    MessageSquare,
    Briefcase,
    Globe,
    FileText,
    User,
    Settings,
    Bell,
    Search,
    TrendingUp,
    MapPin,
    DollarSign,
    Calendar,
    ArrowRight,
    SearchCode,
    Loader2,
    Bookmark,
    LogOut
} from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import toast from "react-hot-toast";

// Simple CSS-only Bar Chart Component
const SimpleBarChart = ({ data, color }: { data: number[], color: string }) => {
    const max = Math.max(...data, 10);
    return (
        <div className="flex items-end h-32 gap-2 mt-4">
            {data.map((value, i) => (
                <div key={i} className="flex-1 flex flex-col justify-end group cursor-pointer">
                    <div
                        className={`w-full rounded-t-md opacity-60 group-hover:opacity-100 transition-all duration-300 ${color}`}
                        style={{ height: `${(value / max) * 100}%` }}
                    ></div>
                </div>
            ))}
        </div>
    );
};

export default function DashboardPage() {
    const { data: session, status } = useSession();
    const router = useRouter();
    const [applications, setApplications] = useState<any[]>([]);
    const [stats, setStats] = useState<any[]>([]);
    const [trendingJobs, setTrendingJobs] = useState<any[]>([]);
    const [topTalent, setTopTalent] = useState<any[]>([]);
    const [userStats, setUserStats] = useState({ profileViews: 0, recentVisitors: [] });
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (status === "unauthenticated") {
            router.push("/login");
        }
    }, [status, router]);

    useEffect(() => {
        const fetchData = async () => {
            if (session?.user) {
                try {
                    // Fetch applications
                    const resApps = await fetch('/api/applications');
                    if (resApps.ok) {
                        const dataApps = await resApps.json();
                        setApplications(dataApps);
                    }

                    // Fetch Global Stats & Trending Jobs
                    const resStats = await fetch('/api/dashboard/stats');
                    if (resStats.ok) {
                        const dataStats = await resStats.json();
                        setStats(dataStats.stats || []);
                        setTrendingJobs(dataStats.trendingJobs || []);
                        setUserStats(dataStats.userStats || { profileViews: 0, recentVisitors: [] });
                    }

                    // Fetch Talent if Recruiter
                    if (session.user.role === 'recruiter') {
                        const resTalent = await fetch('/api/recruiter/talent');
                        if (resTalent.ok) {
                            const dataTalent = await resTalent.json();
                            setTopTalent(dataTalent);
                        }
                    }
                } catch (error) {
                    console.error("Failed to fetch dashboard data", error);
                    toast.error("Failed to load dashboard data");
                } finally {
                    setLoading(false);
                }
            }
        };

        if (status === "authenticated") {
            fetchData();
        }
    }, [session, status]);

    if (status === "loading" || loading) {
        return (
            <div className="flex justify-center items-center h-screen bg-[#0f172a]">
                <Loader2 className="animate-spin h-10 w-10 text-blue-500" />
            </div>
        );
    }

    if (!session) return null;

    return (
        <div className="min-h-screen bg-[#0f172a] text-white flex font-sans overflow-hidden">
            {/* Sidebar (Hidden on mobile, visible on lg) */}
            <aside className="hidden lg:flex flex-col w-64 border-r border-white/10 bg-slate-900/50 backdrop-blur-xl h-screen fixed left-0 top-16 pt-6 px-4 z-40">
                <div className="space-y-6">
                    <div>
                        <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-4 px-2">Menu</p>
                        <nav className="space-y-1">
                            <Link href="/dashboard">
                                <Button variant="ghost" className="w-full justify-start text-blue-400 bg-blue-500/10 hover:bg-blue-500/20 hover:text-blue-300">
                                    <LayoutDashboard className="mr-3 h-5 w-5" /> Dashboard
                                </Button>
                            </Link>
                            <Link href="/messages">
                                <Button variant="ghost" className="w-full justify-start text-gray-400 hover:text-white hover:bg-white/5">
                                    <MessageSquare className="mr-3 h-5 w-5" /> Messages
                                </Button>
                            </Link>
                            <Link href="/applications">
                                <Button variant="ghost" className="w-full justify-start text-gray-400 hover:text-white hover:bg-white/5">
                                    <Briefcase className="mr-3 h-5 w-5" /> {session.user.role === 'recruiter' ? 'All Applications' : 'My Applications'}
                                </Button>
                            </Link>
                            {session.user.role === 'recruiter' && (
                                <Link href="/discovery">
                                    <Button variant="ghost" className="w-full justify-start text-gray-400 hover:text-white hover:bg-white/5">
                                        <SearchCode className="mr-3 h-5 w-5 text-blue-400" /> Talent Discovery
                                    </Button>
                                </Link>
                            )}
                            <Link href="/jobs">
                                <Button variant="ghost" className="w-full justify-start text-gray-400 hover:text-white hover:bg-white/5">
                                    <Globe className="mr-3 h-5 w-5" /> Browse Jobs
                                </Button>
                            </Link>
                            <Link href="/resume-ats">
                                <Button variant="ghost" className="w-full justify-start text-gray-400 hover:text-white hover:bg-white/5">
                                    <FileText className="mr-3 h-5 w-5" /> Resume & ATS
                                </Button>
                            </Link>
                        </nav>
                    </div>

                    <div>
                        <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-4 px-2">Account</p>
                        <nav className="space-y-1">
                            <Link href="/profile">
                                <Button variant="ghost" className="w-full justify-start text-gray-400 hover:text-white hover:bg-white/5">
                                    <User className="mr-3 h-5 w-5" /> My Profile
                                </Button>
                            </Link>
                            <Link href="/settings">
                                <Button variant="ghost" className="w-full justify-start text-gray-400 hover:text-white hover:bg-white/5">
                                    <Settings className="mr-3 h-5 w-5" /> Settings
                                </Button>
                            </Link>
                        </nav>
                    </div>
                </div>

                <div className="mt-auto pb-8">
                    <div className="p-4 rounded-xl bg-gradient-to-br from-blue-600 to-purple-600 relative overflow-hidden">
                        <div className="relative z-10">
                            <h4 className="font-bold text-white mb-1">Upgrade to Pro</h4>
                            <p className="text-xs text-blue-100 mb-3">Get 50% more visibility</p>
                            <Button size="sm" className="w-full bg-white text-blue-600 hover:bg-blue-50 border-none">Upgrade</Button>
                        </div>
                        <div className="absolute top-0 right-0 -mt-2 -mr-2 w-16 h-16 bg-white/20 rounded-full blur-xl"></div>
                    </div>
                </div>
            </aside>

            {/* Main Content Area - Expanded Width & Padding */}
            <main className="flex-1 lg:pl-64 pt-24 pb-12 px-8 sm:px-12 lg:px-20 w-full">
                <div className="max-w-[1200px] mx-auto">

                    {/* Header Section */}
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-10">
                        <div>
                            <h1 className="text-3xl font-bold text-white tracking-tight">
                                Overview
                            </h1>
                            <p className="text-gray-400 mt-1">
                                Here is what's happening with your job search today.
                            </p>
                        </div>
                        <div className="flex items-center gap-4">
                            <div className="relative hidden md:block w-96">
                                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-500" />
                                <input
                                    type="text"
                                    placeholder={session.user.role === 'recruiter' ? "Search for candidates, skills..." : "Search for jobs, companies..."}
                                    className="bg-slate-800/50 border border-white/10 rounded-full pl-10 pr-4 py-2.5 text-sm text-white focus:outline-none focus:ring-2 focus:ring-blue-500 w-full transition-all"
                                />
                            </div>
                            <Button size="icon" variant="ghost" className="rounded-full bg-slate-800/50 border border-white/10 text-gray-400 hover:text-white relative h-10 w-10">
                                <Bell className="h-5 w-5" />
                                <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full"></span>
                            </Button>
                            {session.user.role === 'recruiter' ? (
                                <div className="flex gap-3">
                                    <Link href="/messages">
                                        <Button className="bg-white/5 hover:bg-white/10 text-blue-400 border border-blue-500/30 rounded-full px-6 h-10 gap-2">
                                            <MessageSquare className="h-4 w-4" /> Message Talent
                                        </Button>
                                    </Link>
                                    <Link href="/post-job">
                                        <Button className="bg-blue-600 hover:bg-blue-500 rounded-full px-6 h-10 shadow-lg shadow-blue-500/20">
                                            <Briefcase className="mr-2 h-4 w-4" /> Post Job
                                        </Button>
                                    </Link>
                                </div>
                            ) : (
                                <Link href="/jobs">
                                    <Button className="bg-blue-600 hover:bg-blue-500 rounded-full px-6 h-10">
                                        Find Jobs
                                    </Button>
                                </Link>
                            )}
                        </div>
                    </div>

                    {/* Main Grid Layout */}
                    <div className="grid grid-cols-1 xl:grid-cols-12 gap-8">

                        {/* Left Column (Stats & Charts) */}
                        <div className="xl:col-span-8 space-y-8">
                            {/* Stats Cards */}
                            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                                <div className="bg-slate-900/50 backdrop-blur-md rounded-2xl p-6 border border-white/10 hover:border-blue-500/50 transition-all group">
                                    <div className="flex justify-between items-start mb-4">
                                        <div className="p-3 bg-blue-500/10 rounded-xl text-blue-400 group-hover:bg-blue-500/20 group-hover:scale-110 transition-all">
                                            <Briefcase className="h-6 w-6" />
                                        </div>
                                        <span className="text-xs font-semibold text-green-400 bg-green-500/10 px-2 py-1 rounded-full">+12%</span>
                                    </div>
                                    <h3 className="text-3xl font-bold text-white mb-1">{applications.length}</h3>
                                    <p className="text-sm text-gray-400">Total {session.user.role === 'recruiter' ? 'Candidates' : 'Applications'}</p>
                                </div>

                                <div className="bg-slate-900/50 backdrop-blur-md rounded-2xl p-6 border border-white/10 hover:border-purple-500/50 transition-all group relative overflow-hidden">
                                    <div className="absolute -right-6 -top-6 w-24 h-24 bg-purple-500/10 rounded-full group-hover:bg-purple-500/20 transition-all"></div>
                                    <div className="flex justify-between items-start mb-4 relative z-10">
                                        <div className="p-3 bg-purple-500/10 rounded-xl text-purple-400 group-hover:bg-purple-500/20 group-hover:scale-110 transition-all">
                                            <Bookmark className="h-6 w-6" />
                                        </div>
                                        <span className="text-xs font-semibold text-gray-400 bg-white/5 px-2 py-1 rounded-full">Total</span>
                                    </div>
                                    <h3 className="text-3xl font-bold text-white mb-1 relative z-10">0</h3>
                                    <p className="text-sm text-gray-400 relative z-10">Saved Jobs</p>
                                </div>

                                <div className="bg-slate-900/50 backdrop-blur-md rounded-2xl p-6 border border-white/10 hover:border-pink-500/50 transition-all group">
                                    <div className="flex justify-between items-start mb-4">
                                        <div className="p-3 bg-pink-500/10 rounded-xl text-pink-400 group-hover:bg-pink-500/20 group-hover:scale-110 transition-all">
                                            <User className="h-6 w-6" />
                                        </div>
                                        <span className="text-xs font-medium text-gray-500">All Time</span>
                                    </div>
                                    <h3 className="text-3xl font-bold text-white mb-1">{userStats.profileViews}</h3>
                                    <p className="text-sm text-gray-400">Profile Views</p>
                                </div>
                            </div>

                            {/* Activity & Trends Charts */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                {/* Chart 1 */}
                                <div className="bg-slate-900/50 backdrop-blur-md rounded-2xl p-6 border border-white/10">
                                    <div className="flex justify-between items-center mb-6">
                                        <h3 className="font-semibold text-lg">Profile Activity</h3>
                                        <select className="bg-slate-800 text-xs text-gray-400 rounded-lg px-2 py-1 border-none outline-none">
                                            <option>This Week</option>
                                            <option>This Month</option>
                                        </select>
                                    </div>
                                    {/* Simulated CSS Chart */}
                                    <SimpleBarChart data={[40, 70, 45, 90, 60, 85, 100]} color="bg-blue-500" />
                                    <div className="flex justify-between mt-4 text-xs text-gray-500">
                                        <span>Mon</span><span>Tue</span><span>Wed</span><span>Thu</span><span>Fri</span><span>Sat</span><span>Sun</span>
                                    </div>
                                </div>

                                {/* Chart 2 ("Outsider" Data Visualized) */}
                                <div className="bg-slate-900/50 backdrop-blur-md rounded-2xl p-6 border border-white/10 h-full">
                                    <div className="flex justify-between items-center mb-6">
                                        <h3 className="font-semibold text-lg flex items-center gap-2">
                                            <Globe className="h-4 w-4 text-green-400" /> Global Market
                                        </h3>
                                        <span className="bg-green-500/10 text-green-400 text-xs px-2 py-1 rounded-full font-medium">Live</span>
                                    </div>
                                    <div className="space-y-4">
                                        {stats.length > 0 ? stats.map((stat, i) => (
                                            <div key={i} className="flex items-center justify-between p-4 rounded-xl bg-white/5 hover:bg-white/10 transition-colors border border-transparent hover:border-white/10 cursor-default">
                                                <div>
                                                    <p className="text-sm text-gray-400">{stat.label}</p>
                                                    <p className="text-2xl font-bold text-white mt-1">{stat.value}</p>
                                                </div>
                                                <div className="text-right">
                                                    <span className={`block text-sm font-bold ${stat.color}`}>{stat.trend}</span>
                                                    <span className="text-xs text-gray-600">vs last week</span>
                                                </div>
                                            </div>
                                        )) : (
                                            <div className="text-center text-gray-500 py-8">Loading market data...</div>
                                        )}
                                    </div>
                                </div>
                            </div>

                            {/* Recent Activity Table */}
                            <div className="bg-slate-900/50 backdrop-blur-md rounded-2xl border border-white/10 overflow-hidden">
                                <div className="px-6 py-5 border-b border-white/10 flex justify-between items-center">
                                    <h3 className="font-bold text-lg">Recent Applications</h3>
                                    <Link href="/jobs" className="text-sm text-blue-400 hover:text-blue-300">View All</Link>
                                </div>
                                <div className="overflow-x-auto">
                                    <table className="w-full text-left text-sm">
                                        <thead className="bg-white/5 text-gray-400">
                                            <tr>
                                                <th className="px-6 py-4 font-medium">Role</th>
                                                <th className="px-6 py-4 font-medium">Company</th>
                                                <th className="px-6 py-4 font-medium">Date</th>
                                                <th className="px-6 py-4 font-medium">Status</th>
                                                <th className="px-6 py-4 font-medium text-right">Action</th>
                                            </tr>
                                        </thead>
                                        <tbody className="divide-y divide-white/5">
                                            {applications.length > 0 ? applications.slice(0, 5).map((app) => (
                                                <tr key={app._id} className="hover:bg-white/5 transition-colors">
                                                    <td className="px-6 py-4 font-medium text-white">{app.jobId?.title || "Unknown Job"}</td>
                                                    <td className="px-6 py-4 text-gray-400">{app.jobId?.companyId?.name || "Tech Corp"}</td>
                                                    <td className="px-6 py-4 text-gray-400">{new Date(app.createdAt).toLocaleDateString()}</td>
                                                    <td className="px-6 py-4">
                                                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium capitalize
                                                        ${app.status === 'selected' ? 'bg-green-500/10 text-green-400' :
                                                                app.status === 'rejected' ? 'bg-red-500/10 text-red-400' :
                                                                    'bg-yellow-500/10 text-yellow-400'}`}>
                                                            {app.status}
                                                        </span>
                                                    </td>
                                                    <td className="px-6 py-4 text-right">
                                                        {session.user.role === 'recruiter' ? (
                                                            <div className="flex justify-end gap-2">
                                                                <Link href={`/messages?contactId=${app.applicantId?._id}`}>
                                                                    <Button size="sm" variant="ghost" className="h-8 text-blue-400 hover:text-blue-300 hover:bg-blue-500/10">Chat</Button>
                                                                </Link>
                                                                <Button size="sm" variant="ghost" className="h-8 text-gray-400 hover:text-white">Review</Button>
                                                            </div>
                                                        ) : (
                                                            <Button size="sm" variant="ghost" className="h-8 text-gray-400 hover:text-white">Details</Button>
                                                        )}
                                                    </td>
                                                </tr>
                                            )) : (
                                                <tr>
                                                    <td colSpan={5} className="px-6 py-12 text-center text-gray-500">
                                                        No applications found. <Link href="/jobs" className="text-blue-400 hover:underline">Start applying!</Link>
                                                    </td>
                                                </tr>
                                            )}
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                        </div>

                        {/* Right Sidebar (Trending & Insights) */}
                        <div className="xl:col-span-4 space-y-8">

                            {/* Who Viewed Your Profile - NEW WIDGET */}
                            {/* Recruiter specific Talent Discovery or Job Seeker profile views */}
                            {session.user.role === 'recruiter' ? (
                                <div className="bg-slate-900/50 backdrop-blur-md rounded-2xl p-6 border border-white/10">
                                    <h3 className="font-bold text-lg mb-4 flex items-center gap-2 text-blue-400">
                                        <User className="h-5 w-5" /> Available Talent
                                    </h3>
                                    <div className="space-y-4">
                                        {topTalent.length > 0 ? topTalent.map((talent: any) => (
                                            <div key={talent._id} className="flex items-center gap-3 p-3 bg-white/5 rounded-xl hover:bg-white/10 transition-all border border-transparent hover:border-white/10 group">
                                                <div className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center border border-white/10 overflow-hidden">
                                                    {talent.image ? <img src={talent.image} alt="" className="w-full h-full object-cover" /> : <User className="h-5 w-5 text-gray-500" />}
                                                </div>
                                                <div className="flex-1 min-w-0">
                                                    <p className="font-bold text-white text-sm truncate">{talent.name}</p>
                                                    <p className="text-[10px] text-gray-500 truncate">{talent.skills?.join(', ') || 'General Talent'}</p>
                                                </div>
                                                <Link href={`/messages?contactId=${talent._id}`}>
                                                    <Button size="icon" variant="ghost" className="h-8 w-8 rounded-full bg-blue-500/10 text-blue-400 opacity-0 group-hover:opacity-100 transition-opacity">
                                                        <MessageSquare className="h-4 w-4" />
                                                    </Button>
                                                </Link>
                                            </div>
                                        )) : (
                                            <div className="text-center py-6 text-gray-500 text-sm">No talent found</div>
                                        )}
                                    </div>
                                    <Link href="/discovery">
                                        <Button variant="ghost" className="w-full mt-4 text-xs text-blue-400">Explore All Talent</Button>
                                    </Link>
                                </div>
                            ) : (
                                <div className="bg-slate-900/50 backdrop-blur-md rounded-2xl p-6 border border-white/10">
                                    <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                                        <User className="h-5 w-5 text-pink-400" /> Who Viewed You
                                    </h3>
                                    <div className="space-y-4">
                                        {(userStats.recentVisitors && userStats.recentVisitors.length > 0) ? userStats.recentVisitors.map((visit: any, i: number) => (
                                            <div key={i} className="flex items-center gap-3 p-2 hover:bg-white/5 rounded-lg transition-colors">
                                                <div className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center border border-white/10 overflow-hidden">
                                                    {visit.logo ? (
                                                        <img src={visit.logo} alt={visit.company} className="w-full h-full object-cover" />
                                                    ) : (
                                                        <span className="text-xs font-bold text-gray-400">{visit.company[0]}</span>
                                                    )}
                                                </div>
                                                <div className="flex-1">
                                                    <p className="font-semibold text-white text-sm">{visit.company}</p>
                                                    <p className="text-xs text-gray-400">{Date.now() - new Date(visit.viewedAt).getTime() < 86400000 ? 'Today' : new Date(visit.viewedAt).toLocaleDateString()}</p>
                                                </div>
                                                <Button size="sm" variant="ghost" className="h-7 w-7 p-0 text-blue-400 hover:text-blue-300">
                                                    <ArrowRight className="h-4 w-4" />
                                                </Button>
                                            </div>
                                        )) : (
                                            <div className="text-center py-6 text-gray-500 text-sm">
                                                No recent profile views.
                                                <br />
                                                <span className="text-xs">Optimize your profile to get noticed!</span>
                                            </div>
                                        )}
                                    </div>
                                    <div className="mt-4 pt-4 border-t border-white/10">
                                        <Link href="/profile/stats" className="text-xs text-blue-400 hover:text-blue-300 flex items-center justify-center gap-1">
                                            View all analytics <ArrowRight className="h-3 w-3" />
                                        </Link>
                                    </div>
                                </div>
                            )}

                            {/* Trending Jobs Widget */}
                            <div className="bg-slate-900/50 backdrop-blur-md rounded-2xl p-6 border border-white/10 h-auto">
                                <div className="flex justify-between items-center mb-6">
                                    <h3 className="font-bold text-lg flex items-center gap-2">
                                        <TrendingUp className="h-5 w-5 text-red-400" /> Trending Jobs
                                    </h3>
                                </div>
                                <div className="space-y-4">
                                    {trendingJobs.length > 0 ? trendingJobs.map((job) => (
                                        <div key={job._id || job.title} className="group p-4 rounded-xl bg-white/5 hover:bg-white/10 border border-transparent hover:border-white/10 transition-all cursor-pointer">
                                            <div className="flex justify-between items-start mb-2">
                                                <div className="w-10 h-10 rounded-lg bg-indigo-500/20 flex items-center justify-center text-indigo-400 font-bold">
                                                    {job.company?.[0] || 'C'}
                                                </div>
                                                <Link href={job._id ? `/jobs/${job._id}` : '/jobs'}>
                                                    <Button size="icon" variant="ghost" className="h-8 w-8 text-gray-500 hover:text-white">
                                                        <Briefcase className="h-4 w-4" />
                                                    </Button>
                                                </Link>
                                            </div>
                                            <h4 className="font-bold text-white group-hover:text-blue-400 transition-colors line-clamp-1">{job.title}</h4>
                                            <p className="text-sm text-gray-400 mb-3 line-clamp-1">{job.company}</p>
                                            <div className="flex items-center gap-2 text-xs text-gray-500">
                                                <span className="flex items-center gap-1"><MapPin className="h-3 w-3" /> {job.location || 'Remote'}</span>
                                                <span className="flex items-center gap-1"><DollarSign className="h-3 w-3" /> {job.salary?.replace('USD ', '$') || 'Competitive'}</span>
                                            </div>
                                        </div>
                                    )) : (
                                        <div className="text-center text-gray-500 py-8">No trending jobs found</div>
                                    )}
                                </div>
                                <Link href="/jobs">
                                    <Button variant="ghost" className="w-full mt-4 text-sm text-gray-400 hover:text-white">View All Trending</Button>
                                </Link>
                            </div>

                            {/* Upcoming Events - Repositioned/Kept */}
                            <div className="bg-slate-900/50 backdrop-blur-md rounded-2xl p-6 border border-white/10">
                                <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                                    <Calendar className="h-5 w-5 text-yellow-400" /> Upcoming events
                                </h3>
                                <div className="space-y-4">
                                    <div className="flex gap-3">
                                        <div className="flex flex-col items-center justify-center bg-white/10 rounded-lg w-12 h-12 flex-shrink-0">
                                            <span className="text-xs text-gray-400 uppercase font-bold">Feb</span>
                                            <span className="text-lg font-bold text-white">14</span>
                                        </div>
                                        <div>
                                            <p className="font-semibold text-white text-sm">Tech Career Fair</p>
                                            <p className="text-xs text-gray-400">10:00 AM • Virtual</p>
                                        </div>
                                    </div>
                                    <div className="flex gap-3">
                                        <div className="flex flex-col items-center justify-center bg-white/10 rounded-lg w-12 h-12 flex-shrink-0">
                                            <span className="text-xs text-gray-400 uppercase font-bold">Feb</span>
                                            <span className="text-lg font-bold text-white">18</span>
                                        </div>
                                        <div>
                                            <p className="font-semibold text-white text-sm">Resume Workshop</p>
                                            <p className="text-xs text-gray-400">02:00 PM • Zoom</p>
                                        </div>
                                    </div>
                                    <div className="p-3 rounded-lg bg-blue-500/10 border border-blue-500/20 text-center">
                                        <p className="text-sm text-blue-300 font-medium">Goal: Apply to 5 jobs this week</p>
                                    </div>
                                </div>
                            </div>

                            {/* Profile Completion Widget - Removed to save space or kept? Kept for now, maybe remove specific one if too long */}
                        </div>

                    </div>
                </div>
            </main>
        </div>
    );
}
