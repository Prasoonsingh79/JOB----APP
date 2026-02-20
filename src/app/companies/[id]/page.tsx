"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { Loader2, Globe, MapPin, Users } from "lucide-react";

export default function CompanyProfilePage() {
    const { id } = useParams();
    const [company, setCompany] = useState<any>(null);
    const [jobs, setJobs] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchCompanyAndJobs = async () => {
            try {
                const res = await fetch(`/api/companies/${id}`);
                if (res.ok) {
                    const data = await res.json();
                    setCompany(data.company);
                    setJobs(data.jobs || []);
                }
            } catch (error) {
                console.error("Failed to fetch company details", error);
            } finally {
                setLoading(false);
            }
        };
        if (id) fetchCompanyAndJobs();
    }, [id]);

    if (loading) return <div className="flex justify-center p-12"><Loader2 className="animate-spin" /></div>;
    if (!company) return <div className="text-center p-12">Company not found</div>;

    return (
        <div className="max-w-4xl mx-auto px-4 py-8">
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden mb-8">
                <div className="h-32 bg-gradient-to-r from-blue-500 to-indigo-600"></div>
                <div className="px-8 pb-8 relative">
                    <div className="absolute -top-12 left-8 h-24 w-24 bg-white rounded-xl shadow-md flex items-center justify-center p-2">
                        {company.logo ? <img src={company.logo} className="h-full w-full object-contain" /> : <div className="text-4xl font-bold text-gray-300">{company.name.charAt(0)}</div>}
                    </div>

                    <div className="pt-16">
                        <h1 className="text-3xl font-bold text-gray-900 mb-2">{company.name}</h1>
                        <div className="flex flex-wrap gap-4 text-gray-600 mb-6">
                            {company.website && (
                                <a href={company.website} target="_blank" className="flex items-center gap-1 hover:text-blue-600">
                                    <Globe className="h-4 w-4" /> Website
                                </a>
                            )}
                            {company.location && (
                                <span className="flex items-center gap-1">
                                    <MapPin className="h-4 w-4" /> {company.location}
                                </span>
                            )}
                            {company.size && (
                                <span className="flex items-center gap-1">
                                    <Users className="h-4 w-4" /> {company.size} employees
                                </span>
                            )}
                        </div>

                        <h2 className="text-xl font-semibold mb-3">About Us</h2>
                        <p className="text-gray-700 whitespace-pre-line">{company.description || "No description available."}</p>
                    </div>
                </div>
            </div>

            <div className="space-y-6">
                <h2 className="text-2xl font-bold text-gray-900">Open Vacancies</h2>
                {jobs.length > 0 ? (
                    <div className="grid gap-4">
                        {jobs.map((job) => (
                            <div key={job._id} className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
                                <div className="flex justify-between items-start">
                                    <div>
                                        <h3 className="text-lg font-semibold text-gray-900">{job.title}</h3>
                                        <div className="flex items-center gap-4 text-sm text-gray-500 mt-2">
                                            <span>{job.location}</span>
                                            <span>•</span>
                                            <span>{job.type}</span>
                                            {job.salary && (
                                                <>
                                                    <span>•</span>
                                                    <span>{job.salary.min.toLocaleString()} - {job.salary.max.toLocaleString()} {job.salary.currency}</span>
                                                </>
                                            )}
                                        </div>
                                    </div>
                                    <a href={`/jobs/${job._id}`} className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm font-medium">
                                        View Job
                                    </a>
                                </div>
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="text-center py-12 bg-white rounded-xl border border-gray-100 text-gray-500">
                        No open positions at the moment.
                    </div>
                )}
            </div>
        </div>
    );
}
