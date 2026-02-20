import { NextResponse } from 'next/server';
import dbConnect from '@/lib/dbConnect';
import PreparationMaterial from '@/models/PreparationMaterial';

// GET - Fetch all preparation materials with optional filtering
export async function GET(req: Request) {
    try {
        await dbConnect();

        const { searchParams } = new URL(req.url);
        const category = searchParams.get('category');
        const type = searchParams.get('type');
        const difficulty = searchParams.get('difficulty');
        const search = searchParams.get('search');

        let query: any = {};

        if (category) query.category = category;
        if (type) query.type = type;
        if (difficulty) query.difficulty = difficulty;
        if (search) {
            query.$or = [
                { title: { $regex: search, $options: 'i' } },
                { description: { $regex: search, $options: 'i' } },
                { tags: { $in: [new RegExp(search, 'i')] } },
            ];
        }

        const materials = await PreparationMaterial.find(query)
            .sort({ createdAt: -1 })
            .limit(100);

        return NextResponse.json({ materials });
    } catch (error) {
        console.error('Error fetching preparation materials:', error);
        return NextResponse.json(
            { error: 'Failed to fetch materials' },
            { status: 500 }
        );
    }
}

// POST - Create new preparation material (admin/recruiter only)
export async function POST(req: Request) {
    try {
        await dbConnect();

        const body = await req.json();
        const {
            title,
            description,
            category,
            type,
            url,
            thumbnail,
            duration,
            difficulty,
            tags,
            author,
        } = body;

        const material = await PreparationMaterial.create({
            title,
            description,
            category,
            type,
            url,
            thumbnail,
            duration,
            difficulty,
            tags,
            author,
            isVerified: true,
        });

        return NextResponse.json({ material }, { status: 201 });
    } catch (error) {
        console.error('Error creating preparation material:', error);
        return NextResponse.json(
            { error: 'Failed to create material' },
            { status: 500 }
        );
    }
}
