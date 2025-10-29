import { NextResponse } from "next/server";

type Payload = {
  name?: string;
  email?: string;
  phone?: string;
  message?: string;
};

export async function POST(request: Request) {
  try {
    const body: Payload = await request.json();

    const { name, email, phone, message } = body;

    if (!name || !email || !phone || !message) {
      return NextResponse.json({ error: "All fields are required." }, { status: 400 });
    }

    if (!/^\S+@\S+\.\S+$/.test(email)) {
      return NextResponse.json({ error: "Invalid email address." }, { status: 400 });
    }

    // For now, just log the payload to server console for development.
    // In production, wire this to an email service, CRM, or database.
    // Keep logs minimal and avoid sensitive info in real apps.
    // eslint-disable-next-line no-console
    console.log("[contact] received:", { name, email, phone, message });

    return NextResponse.json({ success: true });
  } catch (err) {
    // eslint-disable-next-line no-console
    console.error("/api/contact error", err);
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }
}
