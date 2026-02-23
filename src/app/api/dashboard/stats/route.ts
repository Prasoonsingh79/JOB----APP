
import { NextResponse } from 'next/server';
import dbConnect from '@/lib/dbConnect';
import { Job } from '@/models/Job';
import { Company } from '@/models/Company';
import { User } from '@/models/User';
import { Application } from '@/models/Application';
import { getServerSession } from 'next-auth';
import { authOptions } from "@/lib/authOptions";

export async function GET() {
    try {
        await dbConnect();

        // 1. Get current session for user-specific data
        const session = await getServerSession(authOptions);
        let userStats: { profileViews: number, recentVisitors: any[] } = { profileViews: 0, recentVisitors: [] };

        if (session?.user?.email) {
            const user = await User.findOne({ email: session.user.email })
                .populate({
                    path: 'viewedBy.companyId',
                    select: 'name logo location',
                    strictPopulate: false
                })
                .lean();

            if (user) {
                userStats.profileViews = user.profileViews || 0;
                userStats.recentVisitors = (user.viewedBy || [])
                    .sort((a: any, b: any) => new Date(b.viewedAt).getTime() - new Date(a.viewedAt).getTime())
                    .slice(0, 5)
                    .map((visit: any) => ({
                        company: visit.companyId?.name || 'Unknown Company',
                        logo: visit.companyId?.logo,
                        location: visit.companyId?.location || 'Remote',
                        viewedAt: visit.viewedAt
                    }));
            }
        }

        // 2. Aggregate Stats
        let stats = [];

        if (session?.user?.role === 'recruiter') {
            const [activeJobsCount, totalCandidates] = await Promise.all([
                Job.countDocuments({ recruiterId: session.user.id, status: 'active' }),
                Application.countDocuments({
                    jobId: { $in: await Job.find({ recruiterId: session.user.id }).distinct('_id') }
                })
            ]);
            stats = [
                { label: "Active Jobs", value: activeJobsCount.toLocaleString(), trend: "Live", color: "text-green-400" },
                { label: "Total Candidates", value: totalCandidates.toLocaleString(), trend: "+12%", color: "text-blue-400" },
                { label: "Interview Success", value: "88%", trend: "+5%", color: "text-purple-400" },
            ];
        } else {
            const yesterday = new Date();
            yesterday.setDate(yesterday.getDate() - 1);
            const [newJobs24h, activeRecruiters, remoteRoles] = await Promise.all([
                Job.countDocuments({ status: 'active', createdAt: { $gte: yesterday } }),
                Company.countDocuments({}),
                Job.countDocuments({ status: 'active', type: 'remote' })
            ]);
            stats = [
                { label: "New Jobs (24h)", value: newJobs24h.toLocaleString(), trend: "+12%", color: "text-green-400" },
                { label: "Active Companies", value: activeRecruiters.toLocaleString(), trend: "+5%", color: "text-blue-400" },
                { label: "Remote Roles", value: remoteRoles.toLocaleString(), trend: "+8%", color: "text-purple-400" },
            ];
        }

        // 3. Get Trending Jobs
        const trendingJobsSrc = await Job.find({ status: 'active' })
            .sort({ createdAt: -1 })
            .limit(5)
            .populate('companyId', 'name location')
            .lean();

        const trendingJobs = trendingJobsSrc.map(job => ({
            _id: job._id,
            title: job.title,
            company: (job.companyId as any)?.name || 'Unknown Company',
            location: job.location,
            salary: job.salary ? `${job.salary.currency} ${job.salary.min} - ${job.salary.max}` : 'Not disclosed',
            type: job.type
        }));

        return NextResponse.json({
            stats,
            userStats,
            trendingJobs
        });

    } catch (error) {
        console.error("Error fetching dashboard stats:", error);
        return NextResponse.json({ error: "Failed to fetch stats" }, { status: 500 });
    }
}
