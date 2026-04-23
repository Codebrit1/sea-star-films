import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const { email } = await req.json();

    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json({ message: "Please enter a valid email" }, { status: 400 });
    }

    const res = await fetch("https://connect.mailerlite.com/api/subscribers", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
        Authorization: `Bearer ${process.env.MAILERLITE_API_KEY}`,
      },
      body: JSON.stringify({
        email,
        groups: process.env.MAILERLITE_GROUP_ID ? [process.env.MAILERLITE_GROUP_ID] : [],
        status: "active",
      }),
    });


    const data = await res.json();
console.log(data,"here is the data")
    if (!res.ok) {
      return NextResponse.json(
        { message: data?.message || "Subscription failed" },
        { status: res.status }
      );
    }

    return NextResponse.json({ message: "Subscribed successfully" });
  } catch (err) {
    console.error("subscribe error:", err);
    return NextResponse.json({ message: "Server error" }, { status: 500 });
  }
}