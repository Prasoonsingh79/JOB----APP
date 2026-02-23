"use client";

import { useState, useEffect } from "react";
import {
    MapPin,
    Navigation,
    Search,
    Filter,
    Briefcase,
    Building2,
    DollarSign,
    ArrowRight,
    Loader2,
    Crosshair,
    Locate,
    MessageSquare
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import Link from "next/link";
import toast from "react-hot-toast";

export default function JobsMap() {
    const [jobs, setJobs] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [userLoc, setUserLoc] = useState<{ lat: number, lng: number } | null>(null);
    const [radius, setRadius] = useState(50); // km
    const [selectedJob, setSelectedJob] = useState<any>(null);
    const [searchQuery, setSearchQuery] = useState("");
    const [isSearchingLocation, setIsSearchingLocation] = useState(false);

    useEffect(() => {
        if (navigator.geolocation) {
            navigator.geolocation.getCurrentPosition(
                (pos) => {
                    const loc = { lat: pos.coords.latitude, lng: pos.coords.longitude };
                    setUserLoc(loc);
                    fetchJobs(loc.lat, loc.lng);
                },
                () => {
                    // Fallback to a default location (e.g., San Francisco)
                    const fallback = { lat: 37.7749, lng: -122.4194 };
                    setUserLoc(fallback);
                    fetchJobs(fallback.lat, fallback.lng);
                    toast.error("Location access denied. Showing jobs in San Francisco.");
                }
            );
        }
    }, []);

    const fetchJobs = async (lat: number, lng: number) => {
        setLoading(true);
        try {
            const res = await fetch(`/api/jobs/geo?lat=${lat}&lng=${lng}&radius=${radius * 1000}`);
            if (res.ok) {
                const data = await res.json();
                setJobs(data);
                if (data.length === 0) {
                    toast("No jobs found in this specific area. Try a larger radius!");
                }
            }
        } catch (error) {
            toast.error("Failed to fetch jobs");
        } finally {
            setLoading(false);
        }
    };

    const handleSearch = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!searchQuery.trim()) return;

        setIsSearchingLocation(true);
        try {
            // Using OpenStreetMap's Nominatim (Free Geocoding)
            const response = await fetch(`https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(searchQuery)}`);
            const data = await response.json();

            if (data && data.length > 0) {
                const { lat, lon } = data[0];
                const newLoc = { lat: parseFloat(lat), lng: parseFloat(lon) };
                setUserLoc(newLoc);
                fetchJobs(newLoc.lat, newLoc.lng);
                toast.success(`Showing jobs near ${data[0].display_name.split(',')[0]}`);
            } else {
                toast.error("Location not found. Try a city or country name.");
            }
        } catch (error) {
            console.error("Geocoding error:", error);
            toast.error("Failed to search location. Please try again.");
        } finally {
            setIsSearchingLocation(false);
        }
    };

    return (
        <div className="min-h-screen bg-[#02040a] text-white flex flex-col overflow-hidden">
            {/* Control Sidebar */}
            <div className="h-20 border-b border-white/5 bg-slate-900/50 backdrop-blur-xl flex items-center px-8 gap-4 sticky top-0 z-20">
                <div className="flex items-center gap-3">
                    <div className="p-2 bg-blue-500/10 rounded-xl">
                        <Navigation className="h-5 w-5 text-blue-400" />
                    </div>
                    <h1 className="text-xl font-bold">Job Radar</h1>
                </div>

                <form onSubmit={handleSearch} className="flex-1 max-w-md ml-8 relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-500" />
                    <Input
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        placeholder="Search any city (e.g. London, Noida, New York)..."
                        className="bg-white/5 border-white/10 pl-10 h-11 rounded-full focus:ring-2 focus:ring-blue-500 transition-all pr-10"
                    />
                    {isSearchingLocation && (
                        <Loader2 className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-blue-500 animate-spin" />
                    )}
                </form>

                <div className="flex items-center gap-6 ml-auto">
                    <div className="flex flex-col">
                        <span className="text-[10px] text-gray-500 uppercase font-bold tracking-widest">Radius</span>
                        <select
                            value={radius}
                            onChange={(e) => setRadius(parseInt(e.target.value))}
                            className="bg-transparent border-none text-sm font-bold text-blue-400 focus:outline-none"
                        >
                            <option value="10">10 km</option>
                            <option value="50">50 km</option>
                            <option value="100">100 km</option>
                            <option value="500">Global</option>
                        </select>
                    </div>
                    <Button
                        onClick={() => userLoc && fetchJobs(userLoc.lat, userLoc.lng)}
                        className="bg-blue-600 hover:bg-blue-500 rounded-full"
                    >
                        Update View
                    </Button>
                </div>
            </div>

            <div className="flex-1 flex relative overflow-hidden">
                {/* Visual Map (High-End Simulated Geospatial Grid) */}
                <div className="flex-1 relative bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] bg-repeat">
                    {/* Animated Grid Lines */}
                    <div className="absolute inset-0 opacity-20"
                        style={{ background: 'linear-gradient(90deg, #1e293b 1px, transparent 1px), linear-gradient(0deg, #1e293b 1px, transparent 1px)', backgroundSize: '40px 40px' }}
                    />

                    {/* User Signal */}
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                        <div className="relative">
                            <div className="absolute inset-0 bg-blue-500/20 rounded-full animate-ping scale-150" />
                            <div className="relative w-8 h-8 bg-blue-600 rounded-full border-4 border-slate-900 shadow-[0_0_20px_#3b82f6] flex items-center justify-center">
                                <Locate className="w-4 h-4 text-white" />
                            </div>
                        </div>
                    </div>

                    {/* Job Pins */}
                    {jobs.map((job, idx) => {
                        // Simulate mapping coordinates to screen position relative to user
                        // This is a visual representation
                        const x = 50 + (Math.random() - 0.5) * 60;
                        const y = 50 + (Math.random() - 0.5) * 60;

                        return (
                            <button
                                key={job._id}
                                onClick={() => setSelectedJob(job)}
                                className="absolute transition-all duration-700 hover:scale-125 hover:z-50"
                                style={{ top: `${y}%`, left: `${x}%` }}
                            >
                                <div className={`relative group p-1.5 rounded-xl border border-white/20 shadow-2xl transition-all ${selectedJob?._id === job._id ? 'bg-blue-500 border-blue-400' : 'bg-slate-900 hover:bg-slate-800'}`}>
                                    <MapPin className={`w-4 h-4 ${selectedJob?._id === job._id ? 'text-white' : 'text-blue-400'}`} />

                                    {/* Tooltip on Hover */}
                                    <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-3 w-48 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
                                        <div className="bg-slate-900 border border-white/10 rounded-xl p-3 shadow-2xl">
                                            <p className="text-[10px] text-gray-500 uppercase font-bold truncate">{job.companyId?.name}</p>
                                            <p className="text-sm font-bold truncate">{job.title}</p>
                                            <p className="text-xs text-green-400 font-medium">{job.salary?.currency} {job.salary?.max}/yr</p>
                                        </div>
                                    </div>
                                </div>
                            </button>
                        );
                    })}

                    {loading && (
                        <div className="absolute inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50">
                            <div className="flex flex-col items-center gap-4">
                                <Loader2 className="w-12 h-12 animate-spin text-blue-500" />
                                <p className="text-blue-400 font-bold uppercase tracking-widest text-sm">Scanning Area...</p>
                            </div>
                        </div>
                    )}

                    {!loading && jobs.length === 0 && (
                        <div className="absolute inset-0 flex items-center justify-center text-center p-8">
                            <div className="max-w-xs flex flex-col items-center gap-4">
                                <div className="p-4 bg-white/5 rounded-full border border-white/10">
                                    <Search className="w-8 h-8 text-gray-500" />
                                </div>
                                <h3 className="text-xl font-bold">No jobs in range</h3>
                                <p className="text-sm text-gray-400">Try increasing the search radius to 100km or "Global" to see more opportunities.</p>
                            </div>
                        </div>
                    )}
                </div>

                {/* Left Results List */}
                <div className="w-80 border-r border-white/5 bg-[#05060f]/80 backdrop-blur-xl flex flex-col">
                    <div className="p-4 border-b border-white/5">
                        <p className="text-[10px] text-gray-500 uppercase font-bold tracking-widest">Nearby Results</p>
                        <h2 className="text-lg font-bold">{jobs.length} Positions Found</h2>
                    </div>
                    <div className="flex-1 overflow-y-auto p-4 space-y-3">
                        {jobs.map((job) => (
                            <button
                                key={job._id}
                                onClick={() => setSelectedJob(job)}
                                className={`w-full text-left p-4 rounded-2xl border transition-all ${selectedJob?._id === job._id ? 'bg-blue-600/10 border-blue-500/50' : 'bg-white/5 border-white/10 hover:bg-white/10'}`}
                            >
                                <div className="flex justify-between items-start mb-2">
                                    <div className="w-10 h-10 rounded-lg bg-white/5 overflow-hidden flex items-center justify-center">
                                        {job.companyId?.logo ? (
                                            <img src={job.companyId.logo} alt="" className="w-full h-full object-cover" />
                                        ) : (
                                            <Building2 className="w-5 h-5 text-gray-600" />
                                        )}
                                    </div>
                                    <span className="text-[10px] font-bold bg-green-500/20 text-green-400 px-2 py-0.5 rounded uppercase">
                                        {job.salary?.currency}{job.salary?.max / 1000}k
                                    </span>
                                </div>
                                <h3 className="font-bold text-sm truncate">{job.title}</h3>
                                <p className="text-xs text-blue-400 mb-2">{job.companyId?.name}</p>
                                <div className="flex items-center gap-2 text-[10px] text-gray-500">
                                    <MapPin className="w-3 h-3" />
                                    <span>{job.location}</span>
                                </div>
                            </button>
                        ))}
                    </div>
                </div>

                {/* Job Info Panel (Floating Right) */}
                <div className={`w-96 bg-slate-900/80 backdrop-blur-2xl border-l border-white/10 p-6 flex flex-col gap-6 transition-all transform ${selectedJob ? 'translate-x-0' : 'translate-x-full'}`}>
                    {selectedJob ? (
                        <>
                            <div className="flex justify-between items-start">
                                <div className="w-16 h-16 rounded-2xl bg-white/5 flex items-center justify-center border border-white/10 overflow-hidden">
                                    {selectedJob.companyId?.logo ? (
                                        <img src={selectedJob.companyId.logo} alt="Logo" className="w-full h-full object-cover" />
                                    ) : (
                                        <Building2 className="w-8 h-8 text-gray-600" />
                                    )}
                                </div>
                                <Button variant="ghost" size="icon" onClick={() => setSelectedJob(null)} className="text-gray-500">×</Button>
                            </div>

                            <div>
                                <h2 className="text-2xl font-bold leading-tight">{selectedJob.title}</h2>
                                <p className="text-blue-400 font-medium mt-1">{selectedJob.companyId?.name}</p>
                            </div>

                            <div className="space-y-3">
                                <div className="flex items-center gap-3 text-sm text-gray-400">
                                    <MapPin className="w-4 h-4" />
                                    <span>{selectedJob.location} (Approx. 2.4 km away)</span>
                                </div>
                                <div className="flex items-center gap-3 text-sm text-gray-400">
                                    <DollarSign className="w-4 h-4" />
                                    <span>{selectedJob.salary?.min} - {selectedJob.salary?.max} {selectedJob.salary?.currency} / year</span>
                                </div>
                                <div className="flex items-center gap-3 text-sm text-gray-400">
                                    <Briefcase className="w-4 h-4" />
                                    <span className="capitalize">{selectedJob.type} position</span>
                                </div>
                            </div>

                            <div className="flex-1 overflow-y-auto py-4">
                                <h4 className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-3">About the role</h4>
                                <p className="text-sm text-gray-400 leading-relaxed">
                                    {selectedJob.description}
                                </p>
                            </div>

                            <div className="flex gap-2">
                                <Link href={`/jobs/${selectedJob._id}`} className="flex-1">
                                    <Button className="w-full bg-slate-800 hover:bg-slate-700 border border-white/10 rounded-xl h-12 font-bold flex items-center justify-center gap-2">
                                        Details
                                    </Button>
                                </Link>
                                <Link href={`/messages?contactId=${selectedJob.recruiterId?._id}`} className="flex-1">
                                    <Button className="w-full bg-blue-600 hover:bg-blue-500 rounded-xl h-12 font-bold flex items-center justify-center gap-2">
                                        <MessageSquare className="w-4 h-4" /> Message
                                    </Button>
                                </Link>
                            </div>
                        </>
                    ) : (
                        <div className="flex-1 flex flex-col items-center justify-center text-center opacity-40">
                            <Crosshair className="w-12 h-12 mb-4" />
                            <p className="text-sm">Click a marker on the radar to view job specifics</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
