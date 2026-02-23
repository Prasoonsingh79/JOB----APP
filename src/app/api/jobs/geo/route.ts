import { NextResponse } from "next/server";
import dbConnect from "@/lib/dbConnect";
import { Job } from "@/models/Job";

export async function GET(req: Request) {
    try {
        const { searchParams } = new URL(req.url);
        const lat = parseFloat(searchParams.get("lat") || "0");
        const lng = parseFloat(searchParams.get("lng") || "0");
        const radius = parseInt(searchParams.get("radius") || "50000"); // radius in meters

        if (!lat || !lng) {
            return NextResponse.json({ error: "Latitude and Longitude are required" }, { status: 400 });
        }

        await dbConnect();

        try {
            // Force recreation of the index using the native driver
            // This is more reliable than Mongoose's createIndexes() in Dev modes
            await Job.collection.createIndex({ coordinates: "2dsphere" });
            console.log("✅ 2dsphere index verified/created");
        } catch (indexError: any) {
            console.error("❌ Index Creation Error:", indexError.message);
            // If there's an index conflict or bad data, we might need to know why
        }

        // MongoDB Geospatial Query
        const jobs = await Job.find({
            coordinates: {
                $near: {
                    $geometry: {
                        type: "Point",
                        coordinates: [lng, lat]
                    },
                    $maxDistance: radius
                }
            },
            status: "active"
        })
            .populate("companyId", "name logo")
            .populate("recruiterId", "name image")
            .limit(20);

        return NextResponse.json(jobs);
    } catch (error: any) {
        console.error("Geo Search Error:", error);
        return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
    }
}
