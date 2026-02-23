import { NextResponse } from "next/server";
import dbConnect from "@/lib/dbConnect";
import { Job } from "@/models/Job";
import "@/models/Company"; // Import Company model for populate

export async function GET(
    req: Request,
    { params }: { params: Promise<{ id: string }> } // Params is a Promise in recent Next.js versions
) {
    try {
        await dbConnect();
        const { id } = await params; // Await params
        const job = await Job.findById(id).populate('companyId').populate('recruiterId');

        if (!job) {
            return NextResponse.json({ error: "Job not found" }, { status: 404 });
        }

        return NextResponse.json(job);
    } catch (error) {
        console.error("Error fetching job:", error);
        return NextResponse.json({ error: "Failed to fetch job" }, { status: 500 });
    }
}

export async function PUT(
    req: Request,
    { params }: { params: Promise<{ id: string }> }
) {
    const { id } = await params;
    // Add update logic for recruiters/admins
    return NextResponse.json({ message: "Not implemented yet" });
}

export async function DELETE(
    req: Request,
    { params }: { params: Promise<{ id: string }> }
) {
    const { id } = await params;
    // Add delete logic
    return NextResponse.json({ message: "Not implemented yet" });
}
