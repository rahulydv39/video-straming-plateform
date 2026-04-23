import { connectToDatabase } from "@/lib/db";
import User from "@/models/User";
import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
    try {
        const {email, username, password} = await request.json();

        if (!email || !username || !password) {
            return NextResponse.json(
                {message: "Missing required fields"}, 
                {status: 400});

        }
        await connectToDatabase()
        const existingUser = await User.findOne({email});
        if (existingUser) {
            return NextResponse.json(
                {message: "User already exists"}, 
                {status: 409});
        }
        await User.create({email, username, password});
        return NextResponse.json(
            {message: "User registered successfully"}, 
            {status: 201});

        }
         catch (error) {
        console.error("Error registering user:", error);
        return NextResponse.json(
            {message: "Internal Server Error"}, 
            {status: 500});
         }

    }