"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { useSession } from "next-auth/react";
import { Button } from "@/components/ui/button";
import { Loader2, MessageSquare, ArrowLeft } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";

export default function JobDetailsPage() {
    const { id } = useParams();
    const router = useRouter();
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
            <Button
                variant="ghost"
                onClick={() => router.back()}
                className="mb-6 pl-0 hover:bg-transparent hover:text-blue-600 gap-2 font-medium"
            >
                <ArrowLeft className="h-4 w-4" /> Back to Search
            </Button>

            <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-8">
                <div className="flex justify-between items-start mb-6">
                    <div>
                        <h1 className="text-3xl font-bold text-gray-900 mb-2">{job.title}</h1>
                        <div className="text-lg text-gray-600 mb-1">{job.companyId.name} • {job.location}</div>
                        <div className="text-sm text-gray-500">Posted {new Date(job.createdAt).toLocaleDateString()}</div>
                    </div>
                    {session?.user.role === 'jobseeker' && (
                        <div className="flex gap-3">
                            <Link href={`/messages?contactId=${job.recruiterId?._id}`}>
                                <Button variant="outline" className="border-gray-200 hover:bg-gray-50 gap-2">
                                    <MessageSquare className="w-4 h-4" /> Message Recruiter
                                </Button>
                            </Link>
                            <Button onClick={handleApply} disabled={applying} className="bg-blue-600 hover:bg-blue-500 text-white">
                                {applying ? "Applying..." : "Apply Now"}
                            </Button>
                        </div>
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
