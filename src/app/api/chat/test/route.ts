import { GoogleGenerativeAI } from "@google/generative-ai";
import { NextResponse } from "next/server";

export async function GET() {
    try {
        const apiKey = process.env.GEMINI_API_KEY;

        if (!apiKey) {
            return NextResponse.json(
                { error: "No API Key found" },
                { status: 500 }
            );
        }

        const genAI = new GoogleGenerativeAI(apiKey);

        // ✅ Correct models to test
        const modelsToTest = [
            "gemini-1.5-flash",
            "gemini-1.5-pro",
            "gemini-1.0-pro",
            "gemini-2.5-flash",
            "gemini-2.0-flash-exp",
            "gemini-pro"
        ];

        const results: Record<string, string> = {};

        for (const modelName of modelsToTest) {
            try {
                const model = genAI.getGenerativeModel({ model: modelName });
                await model.generateContent("Hello");

                results[modelName] = "✅ Available";
            } catch (err: any) {
                results[modelName] = `❌ Not Available: ${err.message}`;
            }
        }

        return NextResponse.json({
            message: "Model availability test complete",
            results,
        });

    } catch (error: any) {
        return NextResponse.json(
            { error: error.message || "Unknown error" },
            { status: 500 }
        );
    }
}