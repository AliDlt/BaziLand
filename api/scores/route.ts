import { NextResponse } from "next/server";
import { connectToDatabase } from "@/lib/mongodb";
import Score from "@/models/Score";

export async function GET() {
    try {
        await connectToDatabase();
        const scores = await Score.find().sort({ value: -1 }).limit(50);
        return NextResponse.json(scores);
    } catch (error) {
        return NextResponse.json(
            { error: "Failed to fetch scores" },
            { status: 500 }
        );
    }
}

export async function POST(req: Request) {
    try {
        await connectToDatabase();
        const body = await req.json();

        const score = await Score.create(body);
        return NextResponse.json(score, { status: 201 });
    } catch (error) {
        return NextResponse.json(
            { error: "Failed to create score" },
            { status: 500 }
        );
    }
}
