import { withAuth } from "next-auth/middleware";

export default withAuth(
    () => { },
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
    // Only protect these routes — leave /, /login, /register, /api, and static files public
    matcher: [
        "/dashboard/:path*",
        "/jobs/:path*",
        "/profile/:path*",
        "/applications/:path*",
        "/messages/:path*",
        "/notifications/:path*",
        "/post-job/:path*",
        "/resume-ats/:path*",
        "/interview-coach/:path*",
        "/video-interview/:path*",
        "/preparation/:path*",
        "/discovery/:path*",
        "/companies/:path*",
        "/admin/:path*",
        "/settings/:path*",
    ],
};
