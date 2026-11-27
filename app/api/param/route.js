import dns from "node:dns/promises"
dns.setServers(["1.1.1.1", "8.8.8.8"]);
import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import Task from "@/models/Tasks";
export async function GET(request) {
  try {
    await connectDB();

    const { searchParams } = new URL(request.url);

    const search = searchParams.get("search") || "";
    const completed = searchParams.get("completed");

    const filter = {};

    if (search) {
      filter.title = {
        $regex: search,
        $options: "i",
      };
    }

    if (completed === "true") {
      filter.completed = true;
    } else if (completed === "false") {
      filter.completed = false;
    }

    const tasks = await Task.find(filter).sort({
      createdAt: -1,
    });

    return NextResponse.json({ tasks }, { status: 200 });
  } catch (error) {
    console.error("Fetch tasks error:", error);

    return NextResponse.json(
      { message: "Failed to fetch tasks" },
      { status: 500 }
    );
  }
}