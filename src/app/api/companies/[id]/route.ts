import { NextResponse } from "next/server";
import dbConnect from "@/lib/dbConnect";
import { Company } from "@/models/Company";
import { Job } from "@/models/Job";

export async function GET(
    req: Request,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        await dbConnect();
        const { id } = await params;
        const company = await Company.findById(id);

        if (!company) {
            return NextResponse.json({ error: "Company not found" }, { status: 404 });
        }

        // Fetch active jobs associated with this company
        const jobs = await Job.find({ companyId: id, status: 'active' }).sort({ createdAt: -1 });

        return NextResponse.json({ company, jobs });
    } catch (error) {
        console.error("Error fetching company:", error);
        return NextResponse.json({ error: "Failed to fetch company" }, { status: 500 });
    }
}
