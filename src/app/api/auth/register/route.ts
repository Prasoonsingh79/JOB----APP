import { NextResponse } from "next/server";
import dbConnect from "@/lib/dbConnect";
import { User } from "@/models/User";
import bcrypt from "bcryptjs";
import { z } from "zod";

// Validation schema for registration
const registerSchema = z.object({
    name: z.string().min(2, "Name must be at least 2 characters"),
    email: z.string().email("Invalid email address"),
    password: z.string().min(6, "Password must be at least 6 characters"),
    role: z.enum(["jobseeker", "recruiter"]),
});

export async function POST(req: Request) {
    try {
        const body = await req.json();

        // 1. Validate input
        const validatedData = registerSchema.safeParse(body);
        if (!validatedData.success) {
            return NextResponse.json(
                { error: "Validation failed", details: validatedData.error.format() },
                { status: 400 }
            );
        }

        const { name, email, password, role } = validatedData.data;

        // 2. Connect to database
        await dbConnect();

        // 3. Check if user already exists
        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return NextResponse.json(
                { error: "User with this email already exists" },
                { status: 400 }
            );
        }

        // 4. Hash password
        const hashedPassword = await bcrypt.hash(password, 12);

        // 5. Create new user
        const user = await User.create({
            name,
            email,
            password: hashedPassword,
            role,
            provider: 'credentials',
        });

        return NextResponse.json(
            {
                message: "User registered successfully",
                user: {
                    id: user._id,
                    name: user.name,
                    email: user.email,
                    role: user.role
                }
            },
            { status: 201 }
        );

    } catch (error: any) {
        console.error("Registration Error:", error);
        return NextResponse.json(
            { error: "Internal Server Error", message: error.message },
            { status: 500 }
        );
    }
}
