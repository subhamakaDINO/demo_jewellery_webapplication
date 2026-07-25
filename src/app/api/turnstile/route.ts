import { NextResponse } from "next/server";

/**
 * Cloudflare Turnstile server-side verification scaffold.
 */
export async function POST(request: Request) {
  try {
    const { token } = await request.json();
    const secret = process.env.TURNSTILE_SECRET_KEY;

    if (!secret) {
      return NextResponse.json({
        success: true,
        bypassed: true,
        message: "Turnstile not configured — bypassed in development.",
      });
    }

    const formData = new FormData();
    formData.append("secret", secret);
    formData.append("response", token);

    const result = await fetch(
      "https://challenges.cloudflare.com/turnstile/v0/siteverify",
      { method: "POST", body: formData }
    );
    const data = await result.json();

    return NextResponse.json(data);
  } catch {
    return NextResponse.json({ success: false }, { status: 500 });
  }
}
