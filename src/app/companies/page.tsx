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
        <div className="flex flex-col items-center justify-center min-h-[60vh] text-center px-4">
            <h1 className="text-4xl font-bold text-white mb-4">Companies</h1>
            <p className="text-gray-400 max-w-md">
                We are currently connecting with top employers to bring you the best opportunities. This section will be live soon!
            </p>
        </div>
    );
}
