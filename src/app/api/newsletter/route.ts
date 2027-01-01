import { NextResponse } from "next/server";
import { Resend } from "resend";

export const runtime = "nodejs";

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const requests = new Map<string, number>();
let resetAt = 0;

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  const email = typeof body?.email === "string" ? body.email.trim().toLowerCase() : "";
  if (email.length > 254 || !emailPattern.test(email)) {
    return NextResponse.json({ message: "Enter a valid email address." }, { status: 400 });
  }

  const apiKey = process.env.RESEND_API_KEY;
  const segmentId = process.env.RESEND_NEWSLETTER_SEGMENT_ID;
  if (!apiKey || !segmentId) {
    return NextResponse.json({ message: "Subscriptions are temporarily unavailable." }, { status: 503 });
  }

  const now = Date.now();
  if (now >= resetAt) {
    requests.clear();
    resetAt = now + 60_000;
  }
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  const attempts = requests.get(ip) ?? 0;
  if (attempts >= 5 || requests.size >= 5000) {
    return NextResponse.json({ message: "Please wait a minute and try again." }, { status: 429 });
  }
  requests.set(ip, attempts + 1);

  try {
    const { contacts } = new Resend(apiKey);
    const existing = await contacts.get({ email });
    if (existing.data?.unsubscribed) {
      return NextResponse.json({ message: "This address previously unsubscribed. Contact Olyxee to rejoin." }, { status: 409 });
    }

    if (existing.error && existing.error.statusCode !== 404) {
      throw new Error(existing.error.name);
    }
    const result = existing.data
      ? await contacts.segments.add({ contactId: existing.data.id, segmentId })
      : await contacts.create({ email, segments: [{ id: segmentId }] });

    if (result.error) throw new Error(result.error.name);
    return NextResponse.json({ message: "You’re subscribed." });
  } catch {
    return NextResponse.json({ message: "We couldn’t complete your subscription. Please try again." }, { status: 502 });
  }
}
