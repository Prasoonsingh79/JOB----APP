import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/authOptions";
import dbConnect from "@/lib/dbConnect";
import { Message } from "@/models/Message";
import { User } from "@/models/User";

export async function GET() {
    try {
        const session = await getServerSession(authOptions);
        if (!session) {
            return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
        }

        await dbConnect();

        // Find all unique users the current user has chatted with
        const sentMessages = await Message.distinct("receiverId", { senderId: session.user.id });
        const receivedMessages = await Message.distinct("senderId", { receiverId: session.user.id });

        const contactIds = Array.from(new Set([...sentMessages, ...receivedMessages]));

        const contacts = await User.find({
            _id: { $in: contactIds }
        }).select("name email image role");

        // Format contacts with last message info (simplified)
        const contactsWithInfo = await Promise.all(contacts.map(async (contact) => {
            const lastMsg = await Message.findOne({
                $or: [
                    { senderId: session.user.id, receiverId: contact._id },
                    { senderId: contact._id, receiverId: session.user.id }
                ]
            }).sort({ createdAt: -1 });

            return {
                _id: contact._id,
                name: contact.name,
                image: contact.image,
                role: contact.role,
                lastMessage: lastMsg?.content || "",
                time: lastMsg?.createdAt || null,
            };
        }));

        return NextResponse.json(contactsWithInfo);
    } catch (error: any) {
        console.error("Fetch Contacts Error:", error);
        return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
    }
}
