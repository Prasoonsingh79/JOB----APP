"use client";

import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import toast from "react-hot-toast";

export default function CreateCompanyPage() {
    const { data: session } = useSession();
    const router = useRouter();
    const { register, handleSubmit, formState: { errors } } = useForm();
    const [loading, setLoading] = useState(false);

    if (!session || session.user.role !== 'recruiter' && session.user.role !== 'admin') {
        return <div className="p-8 text-center bg-gray-50 min-h-screen flex items-center justify-center">Unauthorized</div>;
    }

    const onSubmit = async (data: any) => {
        setLoading(true);
        try {
            const res = await fetch('/api/companies', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(data)
            });

            if (!res.ok) throw new Error("Failed to create company");

            toast.success("Company profile created!");
            router.push('/dashboard');
        } catch (error) {
            toast.error("Error creating company");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="max-w-2xl mx-auto px-4 py-8">
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-8">
                <h1 className="text-2xl font-bold mb-6">Create Company Profile</h1>

                <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                    <div>
                        <label className="block text-sm font-medium mb-1">Company Name</label>
                        <Input {...register("name", { required: true })} placeholder="e.g. TechCorp Inc." />
                        {errors.name && <span className="text-red-500 text-xs">Required</span>}
                    </div>

                    <div>
                        <label className="block text-sm font-medium mb-1">Website</label>
                        <Input {...register("website")} placeholder="https://example.com" />
                    </div>

                    <div>
                        <label className="block text-sm font-medium mb-1">Logo URL</label>
                        <Input {...register("logo")} placeholder="https://..." />
                    </div>

                    <div>
                        <label className="block text-sm font-medium mb-1">Description</label>
                        <textarea
                            {...register("description")}
                            rows={4}
                            className="w-full p-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium mb-1">Industry</label>
                        <Input {...register("industry")} placeholder="e.g. Software, Finance" />
                    </div>

                    <div>
                        <Button type="submit" className="w-full" disabled={loading}>
                            {loading ? "Creating..." : "Create Company"}
                        </Button>
                    </div>
                </form>
            </div>
        </div>
    );
}
