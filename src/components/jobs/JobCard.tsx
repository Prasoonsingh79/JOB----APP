import Link from "next/link";
import { MapPin, Briefcase, DollarSign, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";

interface JobProps {
    _id: string;
    title: string;
    companyId: {
        name: string;
        logo?: string;
    };
    location: string;
    salary: {
        min: number;
        max: number;
        currency: string;
    };
    type: string;
    createdAt: string;
}

export default function JobCard({ job }: { job: any }) {
    const isExternal = job.isExternal;

    return (
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 hover:shadow-md transition-shadow mb-4">
            <div className="flex items-start justify-between">
                <div className="flex gap-4">
                    <div className="h-12 w-12 rounded-lg bg-gray-100 flex items-center justify-center text-xl font-bold text-gray-400 overflow-hidden">
                        {job.companyId.logo ? (
                            <img src={job.companyId.logo} alt={job.companyId.name} className="h-full w-full object-cover" />
                        ) : (
                            job.companyId.name.charAt(0)
                        )}
                    </div>
                    <div>
                        <div className="flex items-center gap-2">
                            <h3 className="font-semibold text-lg text-gray-900">{job.title}</h3>
                            {isExternal && <span className="bg-blue-100 text-blue-800 text-xs px-2 py-0.5 rounded-full">External</span>}
                        </div>
                        <p className="text-gray-500 text-sm">{job.companyId.name}</p>
                    </div>
                </div>
                {isExternal ? (
                    <a href={job.applyUrl} target="_blank" rel="noopener noreferrer">
                        <Button variant="outline">Apply on Site</Button>
                    </a>
                ) : (
                    <Link href={`/jobs/${job._id}`}>
                        <Button variant="outline">View Details</Button>
                    </Link>
                )}
            </div>

            <div className="mt-4 flex flex-wrap gap-2 text-sm text-gray-600">
                <span className="flex items-center gap-1 bg-gray-50 px-3 py-1 rounded-full">
                    <MapPin className="h-4 w-4" /> {job.location}
                </span>
                <span className="flex items-center gap-1 bg-gray-50 px-3 py-1 rounded-full">
                    <Briefcase className="h-4 w-4" /> {job.type}
                </span>
                {(job.salary?.min > 0 || job.salary?.max > 0) && (
                    <span className="flex items-center gap-1 bg-gray-50 px-3 py-1 rounded-full">
                        <DollarSign className="h-4 w-4" /> {job.salary.min.toLocaleString()} - {job.salary.max.toLocaleString()}
                    </span>
                )}
                <span className="flex items-center gap-1 bg-gray-50 px-3 py-1 rounded-full">
                    <Clock className="h-4 w-4" /> {new Date(job.createdAt).toLocaleDateString()}
                </span>
            </div>
        </div>
    );
}
