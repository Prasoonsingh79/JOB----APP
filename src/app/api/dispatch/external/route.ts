import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/authOptions";
import { Resend } from 'resend';
import twilio from 'twilio';
import nodemailer from 'nodemailer';

export async function POST(req: Request) {
    try {
        const session = await getServerSession(authOptions);
        if (!session || (session.user.role !== 'recruiter' && session.user.role !== 'admin')) {
            return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
        }

        const { name, email, phoneNumber, message } = await req.json();

        if (!email || !phoneNumber || !message) {
            return NextResponse.json({ error: "Email, Phone and Message are required" }, { status: 400 });
        }

        let emailSent = false;
        let smsSent = false;
        let emailMethod = "none";

        // 1. ATTEMPT EMAIL DISPATCH
        // Option A: GMAIL SMTP (BEST FOR SENDING TO ANYONE)
        if (process.env.SMTP_USER && process.env.SMTP_PASS && process.env.SMTP_PASS !== "your_16_char_app_password") {
            try {
                const transporter = nodemailer.createTransport({
                    service: 'gmail',
                    auth: {
                        user: process.env.SMTP_USER,
                        pass: process.env.SMTP_PASS,
                    },
                });

                await transporter.sendMail({
                    from: `"JobPortal Outreach" <${process.env.SMTP_USER}>`,
                    to: email,
                    subject: `Job Invitation: Message from ${session.user.name}`,
                    text: message,
                });
                emailSent = true;
                emailMethod = "Gmail SMTP";
                console.log(`[REAL-DELIVERY] Email successfully sent via Gmail to ${email}`);
            } catch (err: any) {
                console.error("[EMAIL-ERROR] Gmail SMTP failed:", err.message);
            }
        }

        // Option B: RESEND FALLBACK
        if (!emailSent && process.env.RESEND_API_KEY && process.env.RESEND_API_KEY !== "re_123456789") {
            try {
                const resend = new Resend(process.env.RESEND_API_KEY);
                await resend.emails.send({
                    from: 'Outreach <onboarding@resend.dev>',
                    to: email,
                    subject: `Job Opportunity: Message from ${session.user.name}`,
                    text: message,
                });
                emailSent = true;
                emailMethod = "Resend API";
                console.log(`[REAL-DELIVERY] Email successfully sent via Resend to ${email}`);
            } catch (err: any) {
                console.error("[EMAIL-ERROR] Resend failed:", err.message);
            }
        }

        // 2. ATTEMPT REAL SMS DISPATCH (TWILIO)
        if (process.env.TWILIO_ACCOUNT_SID && process.env.TWILIO_AUTH_TOKEN && process.env.TWILIO_ACCOUNT_SID !== "your_twilio_sid") {
            try {
                const client = twilio(process.env.TWILIO_ACCOUNT_SID, process.env.TWILIO_AUTH_TOKEN);

                // Smart Phone Formatting
                let formattedNumber = phoneNumber.replace(/\s+/g, ''); // Remove spaces
                if (!formattedNumber.startsWith('+')) {
                    // Default to India (+91) if it's a 10-digit number for your region
                    if (formattedNumber.length === 10) {
                        formattedNumber = `+91${formattedNumber}`;
                    } else if (!formattedNumber.startsWith('+')) {
                        // If it's something else, we still need a '+' for international delivery
                        console.warn(`[SMS-WARNING] Number ${formattedNumber} missing '+' prefix. Twilio might fail.`);
                    }
                }

                await client.messages.create({
                    body: `HI ${name || 'Candidate'}, ${session.user.name} from JobPortal: ${message}`,
                    from: process.env.TWILIO_PHONE_NUMBER,
                    to: formattedNumber
                });
                smsSent = true;
                console.log(`[REAL-DELIVERY] SMS successfully sent to ${formattedNumber}`);
            } catch (err: any) {
                console.error("[SMS-ERROR] Twilio failed:", err.message);
                if (err.message.includes("Permission to send an SMS has not been enabled")) {
                    console.log("\n--- [FIX REQUIRED] ---");
                    console.log("1. Go to Twilio: https://console.twilio.com/us1/develop/sms/settings/geo-permissions");
                    console.log("2. Search for 'India' (or your country) and CHECK THE BOX.");
                    console.log("3. Click 'Save' at the bottom.");
                    console.log("----------------------\n");
                }
            }
        }

        // --- FINAL LOGS ---
        console.log("\n--- [DISPATCH REPORT] ---");
        console.log(`[TARGET] ${name} | ${email} | ${phoneNumber}`);
        console.log(`[EMAIL] Status: ${emailSent ? 'SENT' : 'FAILED'}, Method: ${emailMethod}`);
        console.log(`[SMS] Status: ${smsSent ? 'SENT' : 'FAILED'}`);
        console.log("-------------------------\n");

        return NextResponse.json({
            success: true,
            message: (emailSent && smsSent) ? "Delivered to real person!" : "Dispatched (Check terminal for full report)",
            details: {
                emailStatus: emailSent ? "sent" : "failed",
                emailMethod,
                smsStatus: smsSent ? "sent" : "failed"
            }
        });
    } catch (error: any) {
        console.error("External Dispatch Error:", error);
        return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
    }
}
