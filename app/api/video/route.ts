import { authOptions } from "@/lib/auth";
import { connectToDatabase } from "@/lib/db";
import { IVideo } from "@/models/Video";
import { Video } from "@imagekit/next";
import { NextResponse } from "next/server";

export async function GET() {
    try {
        await connectToDatabase()
        const videos = await Video.find({}).sort({ createdAt: -1 }).
        lean()

        if (!videos || videos.length === 0) {
            return NextResponse.json([], { status: 404 })

    }
    return NextResponse.json(videos, { status: 200 })
    }
    catch (error) {
        return NextResponse.json(
            {error: "Failed to fetch videos" },
            { status: 500 }
        );
    }

}

export async function POST(request: Request) {
    try {
        const session = await getServerSession(authOptions) // Ensure the user is authenticated
        if (!session) {
            return NextResponse.json(
                { error: "Unauthorized" },
                { status: 401 }
            );
        }
        await connectToDatabase()

        const body: IVideo = await request.json()
        if (!body.videourl || !body.title || !body.description) {
            return NextResponse.json(
                { error: "Missing required fields" },
                { status: 400 }
            )
            {
                return NextResponse.json(
                    { error: "Invalid video URL" },
                    { status: 400 }
                )   
            }
        }

        const videoData= {
            ...body,
            controls: body.controls ?? true,
            transformation:{
                quality: body.transformation?.quality ?? "auto",
            }

        }
        const NewVideo = await Video.create(videoData)

        return NextResponse.json(NewVideo, { status: 201 })

    } catch {
        return NextResponse.json(
            { error: "Failed to upload video" },
            { status: 500 }
        );
    }
    }