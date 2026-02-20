import { DefaultSession } from "next-auth";

declare module "next-auth" {
    interface Session {
        user: {
            id: string;
            role: string;
            resumeUrl?: string;
        } & DefaultSession["user"];
    }

    interface User {
        id: string;
        role: string;
        resumeUrl?: string;
    }
}

declare module "next-auth/jwt" {
    interface JWT {
        id: string;
        role: string;
        resumeUrl?: string;
    }
}
