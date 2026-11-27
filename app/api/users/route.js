import dns from "node:dns/promises"
dns.setServers(["1.1.1.1", "8.8.8.8"]);
import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import Product from "@/models/products";

export async function GET() {
  await connectDB();

  const products = await Product.find();

  return NextResponse.json(products);
}

export async function POST(request) {
  await connectDB();

  const body = await request.json();

  const product = await Product.create({
    name: body.name,
    price: body.price,
  });

  return NextResponse.json(product, { status: 201 });
}