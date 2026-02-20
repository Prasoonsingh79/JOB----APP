"use client";

import { useEffect, useState } from "react";
import JobCard from "@/components/jobs/JobCard";
import { Input } from "@/components/ui/input"; // Need to create
import { Button } from "@/components/ui/button";
import { Search, MapPin, Filter } from "lucide-react";
import toast from "react-hot-toast";

export default function JobsPage() {
    const [jobs, setJobs] = useState([]);
    const [loading, setLoading] = useState(true);
    const [filters, setFilters] = useState({
        keyword: "",
        location: "",
        type: ""
    });

    const fetchJobs = async () => {
        setLoading(true);
        try {
            const query = new URLSearchParams(filters).toString();
            const res = await fetch(`/api/jobs?${query}`);
            if (!res.ok) throw new Error("Failed to fetch");
            const data = await res.json();
            setJobs(data);
        } catch (error) {
            toast.error("Failed to load jobs");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchJobs();
    }, []);

    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault();
        fetchJobs();
    };

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="mb-8">
                <h1 className="text-3xl font-bold text-gray-900 mb-4">Find Your Next Job</h1>

                <form onSubmit={handleSearch} className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex flex-col md:flex-row gap-4">
                    <div className="flex-1 relative">
                        <Search className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
                        <Input
                            type="text"
                            placeholder="Job title, keywords, or company"
                            className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                            value={filters.keyword}
                            onChange={(e) => setFilters({ ...filters, keyword: e.target.value })}
                        />
                    </div>
                    <div className="flex-1 relative">
                        <MapPin className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
                        <Input
                            type="text"
                            placeholder="City, state, or remote"
                            className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                            value={filters.location}
                            onChange={(e) => setFilters({ ...filters, location: e.target.value })}
                        />
                    </div>
                    <Button type="submit" size="lg">Search Jobs</Button>
                </form>
            </div>

            <div className="flex flex-col lg:flex-row gap-8">
                {/* Filters Sidebar */}
                <div className="w-full lg:w-1/4 hidden lg:block">
                    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 sticky top-24">
                        <div className="flex items-center gap-2 mb-4">
                            <Filter className="h-5 w-5" />
                            <h2 className="font-semibold">Filters</h2>
                        </div>

                        <div className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium mb-2">Job Type</label>
                                <select
                                    className="w-full p-2 border border-gray-200 rounded-lg"
                                    value={filters.type}
                                    onChange={(e) => setFilters({ ...filters, type: e.target.value })}
                                >
                                    <option value="">All Types</option>
                                    <option value="full-time">Full Time</option>
                                    <option value="part-time">Part Time</option>
                                    <option value="contract">Contract</option>
                                    <option value="remote">Remote</option>
                                </select>
                            </div>
                            {/* Add more filters here */}
                        </div>
                    </div>
                </div>

                {/* Job List */}
                <div className="w-full lg:w-3/4">
                    {loading ? (
                        <div className="text-center py-12">Loading jobs...</div>
                    ) : jobs.length > 0 ? (
                        <div className="space-y-4">
                            {jobs.map((job: any) => (
                                <JobCard key={job._id} job={job} />
                            ))}
                        </div>
                    ) : (
                        <div className="text-center py-12 bg-white rounded-xl border border-gray-100">
                            <p className="text-gray-500 text-lg mb-2">No jobs found matching your criteria.</p>
                            <p className="text-gray-400">Try adjusting your filters or search terms.</p>
                            <Button variant="link" onClick={() => {
                                setFilters({ keyword: "", location: "", type: "" });
                                setTimeout(fetchJobs, 100);
                            }} className="mt-4 text-blue-600">
                                Clear Filters
                            </Button>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
