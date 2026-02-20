"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Loader2, MapPin, Globe } from "lucide-react";

export default function CompaniesPage() {
    const [companies, setCompanies] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchCompanies = async () => {
            try {
                // Fetch basic companies list (you might need to implement this API endpoint)
                // For now, let's assume /api/companies returns all companies
                const res = await fetch("/api/companies");
                if (res.ok) {
                    const data = await res.json();
                    setCompanies(data);
                }
            } catch (error) {
                console.error("Failed to fetch companies:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchCompanies();
    }, []);

    if (loading) return <div className="flex justify-center p-12"><Loader2 className="animate-spin" /></div>;

    return (
        <div className="max-w-7xl mx-auto px-4 py-8">
            <h1 className="text-3xl font-bold mb-8">Top Companies</h1>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {companies.map((company) => (
                    <Link key={company._id} href={`/companies/${company._id}`} className="block group">
                        <div className="bg-white rounded-xl border border-gray-100 p-6 hover:shadow-md transition-all">
                            <div className="flex items-center gap-4 mb-4">
                                <div className="h-16 w-16 bg-gray-50 rounded-lg flex items-center justify-center text-xl font-bold text-gray-400 overflow-hidden">
                                    {company.logo ? (
                                        <img src={company.logo} alt={company.name} className="h-full w-full object-contain" />
                                    ) : (
                                        company.name.charAt(0)
                                    )}
                                </div>
                                <div>
                                    <h2 className="font-semibold text-lg text-gray-900 group-hover:text-blue-600">{company.name}</h2>
                                    <p className="text-sm text-gray-500">{company.industry || "Technology"}</p>
                                </div>
                            </div>
                            <div className="flex items-center gap-4 text-sm text-gray-600">
                                {company.location && (
                                    <span className="flex items-center gap-1">
                                        <MapPin className="h-4 w-4" /> {company.location}
                                    </span>
                                )}
                                {company.website && (
                                    <span className="flex items-center gap-1">
                                        <Globe className="h-4 w-4" /> Website
                                    </span>
                                )}
                            </div>
                        </div>
                    </Link>
                ))}
            </div>
            {companies.length === 0 && (
                <div className="text-center text-gray-500 py-12">No companies found.</div>
            )}
        </div>
    );
}
