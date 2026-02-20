"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { useSession } from "next-auth/react";
import { Button } from "@/components/ui/button";
import { Loader2 } from "lucide-react";
import toast from "react-hot-toast";

export default function JobDetailsPage() {
    const { id } = useParams();
    const { data: session } = useSession();
    const [job, setJob] = useState<any>(null);
    const [loading, setLoading] = useState(true);
    const [applying, setApplying] = useState(false);

    useEffect(() => {
        const fetchJob = async () => {
            try {
                const res = await fetch(`/api/jobs/${id}`);
                if (!res.ok) throw new Error("Job not found");
                const data = await res.json();
                setJob(data);
            } catch (error) {
                toast.error("Failed to load job details");
            } finally {
                setLoading(false);
            }
        };
        if (id) fetchJob();
    }, [id]);

    const handleApply = async () => {
        if (!session) {
            toast.error("Please login to apply");
            return;
        }
        setApplying(true);
        try {
            const res = await fetch('/api/applications', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    jobId: id,
                    resumeUrl: session.user.resumeUrl || "https://example.com/resume.pdf", // Placeholder
                    coverLetter: "I am interested in this role."
                })
            });

            if (!res.ok) {
                const err = await res.json();
                throw new Error(err.error || "Failed to apply");
            }

            toast.success("Application submitted successfully!");
        } catch (error: any) {
            toast.error(error.message);
        } finally {
            setApplying(false);
        }
    };

    if (loading) return <div className="flex justify-center p-12"><Loader2 className="animate-spin" /></div>;
    if (!job) return <div className="text-center p-12">Job not found</div>;

    return (
        <div className="max-w-4xl mx-auto px-4 py-8">
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-8">
                <div className="flex justify-between items-start mb-6">
                    <div>
                        <h1 className="text-3xl font-bold text-gray-900 mb-2">{job.title}</h1>
                        <div className="text-lg text-gray-600 mb-1">{job.companyId.name} • {job.location}</div>
                        <div className="text-sm text-gray-500">Posted {new Date(job.createdAt).toLocaleDateString()}</div>
                    </div>
                    {session?.user.role === 'jobseeker' && (
                        <Button onClick={handleApply} disabled={applying}>
                            {applying ? "Applying..." : "Apply Now"}
                        </Button>
                    )}
                </div>

                <div className="border-t border-gray-100 py-6">
                    <h2 className="text-xl font-semibold mb-4">Job Description</h2>
                    <div className="prose max-w-none text-gray-700 whitespace-pre-line">
                        {job.description}
                    </div>
                </div>

                <div className="border-t border-gray-100 py-6">
                    <h2 className="text-xl font-semibold mb-4">Requirements</h2>
                    <div className="flex flex-wrap gap-2">
                        {job.skills.map((skill: string) => (
                            <span key={skill} className="bg-blue-50 text-blue-700 px-3 py-1 rounded-full text-sm font-medium">
                                {skill}
                            </span>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
