import { NextResponse } from "next/server";

import connectMongoDB from "@/app/lib/mongodb";
import User from "@/app/models/users";

export async function POST(req: Request) {
  try {
    const { email } = await req.json();

    if (!email) {
      return NextResponse.json({ message: "Email is required" }, { status: 400 });
    }

    await connectMongoDB();

    const normalizedEmail = String(email).trim().toLowerCase();
    const user = await User.findOne({ email: normalizedEmail });

    return NextResponse.json({ user });
  } catch (error) {
    console.error("User existence check error:", error);
    return NextResponse.json(
      { message: "Unable to check user existence" },
      { status: 500 }
    );
  }
}
