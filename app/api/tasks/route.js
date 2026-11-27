import dns from "node:dns/promises"
dns.setServers(["1.1.1.1", "8.8.8.8"]);

import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import Task from "@/models/Tasks";

export async function POST(request) {
  try {
    await connectDB();

    const body = await request.json();

    const { title, description } = body;

    if (!title || !title.trim()) {
      return NextResponse.json(
        { message: "Title is required" },
        { status: 400 }
      );
    }

    const task = await Task.create({
      title: title.trim(),
      description: description || "",
    });

    return NextResponse.json(
      {
        message: "Task created successfully",
        task,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("Create task error:", error);

    return NextResponse.json(
      { message: "Failed to create task" },
      { status: 500 }
    );
  }
}

export async function GET() {
  try {
    await connectDB();

    const tasks = await Task.find().sort({ createdAt: -1 });
   
    return NextResponse.json(
      { tasks },
      { status: 200 }
    );
  } catch (error) {
    console.error("Fetch tasks error:", error);

    return NextResponse.json(
      { message: "Failed to fetch tasks" },
      { status: 500 }
    );
  }
}

