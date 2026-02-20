import { NextResponse } from "next/server";
import dbConnect from "@/lib/dbConnect";
import { Company } from "@/models/Company";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/authOptions";
import { User } from "@/models/User";

export async function GET() {
    try {
        await dbConnect();
        const companies = await Company.find({}).select('name logo location industry website');
        return NextResponse.json(companies);
    } catch (error) {
        return NextResponse.json({ error: "Failed to fetch companies" }, { status: 500 });
    }
}

export async function POST(req: Request) {
    try {
        const session = await getServerSession(authOptions);
        if (!session || (session.user.role !== 'recruiter' && session.user.role !== 'admin')) {
            return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
        }

        await dbConnect();
        const body = await req.json();

        const company = await Company.create({
            ...body,
            recruiters: [session.user.id]
        });

        // Update user with companyId
        await User.findByIdAndUpdate(session.user.id, { companyId: company._id });

        return NextResponse.json(company, { status: 201 });
    } catch (error) {
        return NextResponse.json({ error: "Failed to create company" }, { status: 500 });
    }
}
