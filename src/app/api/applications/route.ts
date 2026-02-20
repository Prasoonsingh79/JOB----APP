import { NextResponse } from "next/server";
import dbConnect from "@/lib/dbConnect";
import { Application } from "@/models/Application";
import { Job } from "@/models/Job"; // Import Job model
import "@/models/Company"; // Import Company model for populate
import "@/models/User"; // Import User model for populate
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/authOptions";

export async function GET(req: Request) {
    try {
        const session = await getServerSession(authOptions);
        if (!session) {
            return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
        }

        await dbConnect();

        if (session.user.role === 'jobseeker') {
            const applications = await Application.find({ applicantId: session.user.id })
                .populate({
                    path: 'jobId',
                    select: 'title companyId location type status',
                    populate: { path: 'companyId', select: 'name logo' }
                })
                .sort({ createdAt: -1 });
            return NextResponse.json(applications);
        } else if (session.user.role === 'recruiter') {
            // Find all jobs posted by this recruiter
            const jobs = await Job.find({ recruiterId: session.user.id }).select('_id');
            const jobIds = jobs.map(job => job._id);

            const applications = await Application.find({ jobId: { $in: jobIds } })
                .populate('jobId', 'title')
                .populate('applicantId', 'name email image')
                .sort({ createdAt: -1 });

            return NextResponse.json(applications);
        } else {
            return NextResponse.json({ error: "Invalid role" }, { status: 403 });
        }
    } catch (error) {
        console.error("Error fetching applications:", error);
        return NextResponse.json({ error: "Failed to fetch applications" }, { status: 500 });
    }
}

export async function POST(req: Request) {
    try {
        const session = await getServerSession(authOptions);
        if (!session) {
            return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
        }

        await dbConnect();
        const body = await req.json();
        const { jobId, resumeUrl, coverLetter } = body;

        // Check if already applied
        const existingApplication = await Application.findOne({
            jobId,
            applicantId: session.user.id
        });

        if (existingApplication) {
            return NextResponse.json({ error: "Already applied to this job" }, { status: 400 });
        }

        const application = await Application.create({
            jobId,
            applicantId: session.user.id,
            resumeUrl: resumeUrl || "https://example.com/resume.pdf", // Fallback for now
            coverLetter
        });

        return NextResponse.json(application, { status: 201 });
    } catch (error) {
        console.error(error);
        return NextResponse.json({ error: "Application failed" }, { status: 500 });
    }
}
