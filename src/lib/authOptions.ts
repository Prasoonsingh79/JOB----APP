import type { NextAuthOptions } from "next-auth";
import GoogleProvider from "next-auth/providers/google";
import CredentialsProvider from "next-auth/providers/credentials";
import dbConnect from "@/lib/dbConnect";
import { User } from "@/models/User";
import bcrypt from "bcryptjs";

export const authOptions: NextAuthOptions = {
    providers: [
        GoogleProvider({
            clientId: process.env.GOOGLE_CLIENT_ID || "",
            clientSecret: process.env.GOOGLE_CLIENT_SECRET || "",
        }),
        CredentialsProvider({
            name: "credentials",
            credentials: {
                email: { label: "Email", type: "email" },
                password: { label: "Password", type: "password" }
            },
            async authorize(credentials) {
                if (!credentials?.email || !credentials?.password) {
                    console.log("Auth: Missing email or password");
                    throw new Error("Invalid credentials");
                }

                try {
                    await dbConnect();
                    console.log("Auth: DB Connected, searching for user:", credentials.email);

                    const user = await User.findOne({ email: credentials.email });

                    if (!user) {
                        console.log("Auth: User not found");
                        throw new Error("Invalid credentials");
                    }

                    if (!user.password) {
                        console.log("Auth: User has no password (maybe Google login?)");
                        throw new Error("Please sign in with Google");
                    }

                    const isCorrectPassword = await bcrypt.compare(
                        credentials.password,
                        user.password
                    );

                    if (!isCorrectPassword) {
                        console.log("Auth: Password mismatch");
                        throw new Error("Invalid credentials");
                    }

                    console.log("Auth: Successful login for", user.email);
                    return {
                        id: user._id.toString(),
                        email: user.email,
                        name: user.name,
                        image: user.image,
                        role: user.role
                    };
                } catch (error: any) {
                    console.error("Auth Exception (full):", error);
                    // Give a user-friendly message but separate DB errors from credential errors
                    if (error.message?.includes("connect") || error.message?.includes("ECONNREFUSED") || error.message?.includes("querySrv") || error.message?.includes("server")) {
                        throw new Error("Database connection failed. Please try again.");
                    }
                    throw new Error(error.message || "Authentication failed");
                }
            }
        })
    ],
    callbacks: {
        async session({ session, token }) {
            if (token && session.user) {
                session.user.id = token.id as string;
                session.user.role = token.role as string;
            }
            return session;
        },
        async jwt({ token, user, account }) {
            if (user) {
                token.id = user.id;
                token.role = (user as any).role;
            }
            // If OAuth sign in, ensure user exists in DB and update/set role
            if (account?.provider === 'google') {
                await dbConnect();

                if (!token.email) {
                    return token;
                }

                const existingUser = await User.findOne({ email: token.email });
                if (!existingUser) {
                    // Create basic user
                    const newUser = await User.create({
                        name: token.name || `User ${token.email.split('@')[0]}`,
                        email: token.email,
                        image: token.picture || undefined,
                        provider: 'google',
                        role: 'jobseeker' // Default role
                    });
                    token.id = (newUser as any)._id.toString();
                    token.role = (newUser as any).role;
                } else {
                    token.id = (existingUser as any)._id.toString();
                    token.role = (existingUser as any).role;
                }
            }
            return token;
        }
    },
    pages: {
        signIn: '/login',
        error: '/login'
    },
    session: {
        strategy: "jwt",
    },
    secret: process.env.NEXTAUTH_SECRET,
};
