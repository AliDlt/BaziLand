import { NextResponse } from "next/server";
import { connectToDatabase } from "@/lib/mongodb";
import Game from "@/models/Game";

export async function GET() {
    try {
        await connectToDatabase();
        const games = await Game.find().sort({ createdAt: -1 });
        return NextResponse.json(games);
    } catch (error) {
        return NextResponse.json(
            { error: "Failed to fetch games" },
            { status: 500 }
        );
    }
}

export async function POST(req: Request) {
    try {
        await connectToDatabase();
        const body = await req.json();

        const game = await Game.create(body);
        return NextResponse.json(game, { status: 201 });
    } catch (error) {
        return NextResponse.json(
            { error: "Failed to create game" },
            { status: 500 }
        );
    }
}
