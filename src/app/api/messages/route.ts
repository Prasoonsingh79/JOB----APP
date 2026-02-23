import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/authOptions";
import dbConnect from "@/lib/dbConnect";
import { Message } from "@/models/Message";
import mongoose from "mongoose";

// GET /api/messages - Fetch chat history with a specific user
export async function GET(req: Request) {
    try {
        const session = await getServerSession(authOptions);
        if (!session) {
            return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
        }

        const { searchParams } = new URL(req.url);
        const contactId = searchParams.get("contactId");

        if (!contactId) {
            return NextResponse.json({ error: "Contact ID required" }, { status: 400 });
        }

        await dbConnect();

        const messages = await Message.find({
            $or: [
                { senderId: session.user.id, receiverId: contactId },
                { senderId: contactId, receiverId: session.user.id }
            ]
        }).sort({ createdAt: 1 });

        return NextResponse.json(messages);
    } catch (error: any) {
        console.error("Fetch Messages Error:", error);
        return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
    }
}

// POST /api/messages - Send a new message
export async function POST(req: Request) {
    try {
        const session = await getServerSession(authOptions);
        if (!session) {
            return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
        }

        const { receiverId, content, type = "text" } = await req.json();

        if (!receiverId || !content) {
            return NextResponse.json({ error: "Receiver and content required" }, { status: 400 });
        }

        await dbConnect();

        // 1. Save Message to DB
        const message = await Message.create({
            senderId: session.user.id,
            receiverId,
            content,
            type,
            read: false
        });

        // 2. Mock Real-World Multi-Channel Notification
        if (type === "interview" || content.toLowerCase().includes("interview") || content.toLowerCase().includes("schedule")) {
            const { User } = await import("@/models/User");
            const receiver = await User.findById(receiverId);

            const realPhone = receiver?.phoneNumber || "NOT_SET";
            const realEmail = receiver?.email || "NOT_SET";

            console.log("\n--- REAL-WORLD DISPATCH SYSTEM ---");
            console.log(`[CHANNELS] Dispatching to SMS and EMAIL...`);
            console.log(`[SMS-RELAY] Attempting delivery to: ${realPhone}`);
            console.log(`[EMAIL-SMTP] Outgoing mail to: ${realEmail}`);
            console.log(`[PAYLOAD] "Hello ${receiver?.name || 'User'}, ${session.user.name} has invited you for an interview. Please log in to your dashboard to confirm."`);
            console.log("--- DISPATCH SUCCESSFUL ---\n");
        }

        return NextResponse.json(message, { status: 201 });
    } catch (error: any) {
        console.error("Send Message Error:", error);
        return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
    }
}
