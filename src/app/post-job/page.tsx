"use client";

import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ArrowLeft } from "lucide-react";
import toast from "react-hot-toast";

export default function PostJobPage() {
    const { data: session } = useSession();
    const router = useRouter();
    const { register, handleSubmit, formState: { errors } } = useForm();
    const [loading, setLoading] = useState(false);

    if (!session || session.user.role !== 'recruiter' && session.user.role !== 'admin') {
        return <div className="p-8 text-center">Unauthorized</div>;
    }

    const onSubmit = async (data: any) => {
        setLoading(true);
        try {
            // Split skills by comma
            const skillsArray = data.skills.split(',').map((s: string) => s.trim());

            const payload = {
                ...data,
                skills: skillsArray,
                salary: {
                    min: Number(data.salaryMin),
                    max: Number(data.salaryMax),
                    currency: 'USD'
                },
                companyId: "65c3f9b0e4b0a1b2c3d4e5f6" // Placeholder Company ID - in real app, fetch recruiter's company
            };

            const res = await fetch('/api/jobs', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload)
            });

            if (!res.ok) throw new Error("Failed to post job");

            toast.success("Job posted successfully");
            router.push('/dashboard');
        } catch (error) {
            toast.error("Error posting job");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="max-w-3xl mx-auto px-4 py-8">
            <Button variant="ghost" onClick={() => router.back()} className="mb-6 pl-0 hover:bg-transparent hover:text-blue-600 gap-2">
                <ArrowLeft className="h-4 w-4" /> Back to Dashboard
            </Button>

            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-8">
                <h1 className="text-2xl font-bold mb-6">Post a New Job</h1>

                <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                    <div>
                        <label className="block text-sm font-medium mb-1">Job Title</label>
                        <Input {...register("title", { required: true })} placeholder="e.g. Senior Frontend Developer" />
                        {errors.title && <span className="text-red-500 text-xs">Required</span>}
                    </div>

                    <div>
                        <label className="block text-sm font-medium mb-1">Description</label>
                        <textarea
                            {...register("description", { required: true })}
                            rows={6}
                            className="w-full p-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                            placeholder="Detailed job description..."
                        />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium mb-1">Location</label>
                            <Input {...register("location", { required: true })} placeholder="e.g. New York, NY" />
                        </div>
                        <div>
                            <label className="block text-sm font-medium mb-1">Type</label>
                            <select {...register("type", { required: true })} className="w-full h-10 px-3 border border-gray-200 rounded-lg">
                                <option value="full-time">Full Time</option>
                                <option value="part-time">Part Time</option>
                                <option value="contract">Contract</option>
                                <option value="remote">Remote</option>
                            </select>
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium mb-1">Min Salary</label>
                            <Input type="number" {...register("salaryMin")} placeholder="50000" />
                        </div>
                        <div>
                            <label className="block text-sm font-medium mb-1">Max Salary</label>
                            <Input type="number" {...register("salaryMax")} placeholder="120000" />
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm font-medium mb-1">Experience Level</label>
                        <select {...register("experienceLevel", { required: true })} className="w-full h-10 px-3 border border-gray-200 rounded-lg">
                            <option value="entry">Entry Level</option>
                            <option value="mid">Mid Level</option>
                            <option value="senior">Senior Level</option>
                            <option value="expert">Expert</option>
                        </select>
                    </div>

                    <div>
                        <label className="block text-sm font-medium mb-1">Skills (comma separated)</label>
                        <Input {...register("skills", { required: true })} placeholder="React, Node.js, TypeScript" />
                    </div>

                    <div>
                        <label className="block text-sm font-medium mb-1">Application Deadline</label>
                        <Input type="date" {...register("deadline", { required: true })} />
                    </div>

                    <div className="pt-4">
                        <Button type="submit" className="w-full" disabled={loading}>
                            {loading ? "Posting..." : "Post Job"}
                        </Button>
                    </div>
                </form>
            </div>
        </div>
    );
}
