import { withAuth } from "next-auth/middleware";
import { NextResponse } from "next/server";

export default withAuth(
    function middleware(req) {
        const token = req.nextauth.token;
        const path = req.nextUrl.pathname;

        // Admin Protection
        if (path.startsWith("/admin") && token?.role !== "admin") {
            return NextResponse.redirect(new URL("/dashboard", req.url));
        }

        // Recruiter Protection
        if (path.startsWith("/recruiter") && token?.role !== "recruiter" && token?.role !== "admin") {
            return NextResponse.redirect(new URL("/dashboard", req.url));
        }

        // Job Seeker Protection (optional, or specific routes)
        // if (path.startsWith("/applications") && token?.role !== "jobseeker") { ... }
    },
    {
        callbacks: {
            authorized: ({ token }) => !!token,
        },
        pages: {
            signIn: "/login",
        },
    }
);

export const config = {
    matcher: [
        "/dashboard/:path*",
        "/admin/:path*",
        "/recruiter/:path*",
        "/profile/:path*",
        "/applications/:path*",
        "/jobs",
        "/jobs/:path*",
        "/companies",
        "/companies/:path*",
        "/preparation",
        "/preparation/:path*",
        "/post-job/:path*"
    ],
};
