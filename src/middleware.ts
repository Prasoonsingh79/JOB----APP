import { withAuth } from "next-auth/middleware";
import { NextResponse } from "next/server";

export default withAuth(
    function middleware(req) {
        const token = req.nextauth.token;
        const path = req.nextUrl.pathname;

        // Redirect root "/" always to login page
        if (path === "/") {
            return NextResponse.redirect(new URL("/login", req.url));
        }

        // Admin Protection
        if (path.startsWith("/admin") && token?.role !== "admin") {
            return NextResponse.redirect(new URL("/dashboard", req.url));
        }

        // Recruiter Protection
        if (path.startsWith("/recruiter") && token?.role !== "recruiter" && token?.role !== "admin") {
            return NextResponse.redirect(new URL("/dashboard", req.url));
        }
    },
    {
        callbacks: {
            authorized: ({ token, req }) => {
                const path = req.nextUrl.pathname;
                // Always allow "/" through — we handle it above
                if (path === "/") return true;
                // All other protected routes require a token
                return !!token;
            },
        },
        pages: {
            signIn: "/login",
        },
    }
);

export const config = {
    matcher: [
        "/",                      // ← root now redirects to /login or /dashboard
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
