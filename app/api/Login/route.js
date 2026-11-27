import dns from "node:dns/promises"
dns.setServers(["1.1.1.1", "8.8.8.8"]);

import jwt from "jsonwebtoken";

import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import User from "@/models/Users";
import bcrypt from "bcryptjs";

export async function GET() {
    await connectDB()

    const users = await User.find()

    return NextResponse.json(users , {status : 200})
}

export async function POST(request) {
    try {
        await connectDB();

        const { email, password } = await request.json();

        // 1. Validate input
        if (!email || !password) {
            return NextResponse.json(
                { message: "Email and password are required" },
                { status: 400 }
            );
        }

        // 2. Find user
        const user = await User.findOne({
            email: email.toLowerCase().trim(),
        });

        if (!user) {
            return NextResponse.json(
                { message: "Invalid email or password" },
                { status: 401 }
            );
        }

        // 3. Compare passwords
        const isPasswordCorrect = await bcrypt.compare(
            password,
            user.password
        );

        if (!isPasswordCorrect) {
            return NextResponse.json(
                { message: "Invalid email or password" },
                { status: 401 }
            );
        }



        // Create JWT
        const token = jwt.sign(
            { userId: user._id.toString() },
            process.env.JWT_SECRET,
            { expiresIn: "1d" }
        );

        // 4. Login successful
        const response = NextResponse.json({
            message: "Login successful",
        });

        response.cookies.set("session", token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "lax",
            path: "/",
            maxAge: 60 * 60 * 24,
        });

        return response;



    } catch (error) {
        console.error("Login error:", error);

        return NextResponse.json(
            { message: "Something went wrong" },
            { status: 500 }
        );
    }
}