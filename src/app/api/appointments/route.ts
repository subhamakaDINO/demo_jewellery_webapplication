import { NextResponse } from "next/server";
import { appointmentSchema } from "@/lib/validations";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = appointmentSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Invalid payload", issues: parsed.error.flatten() },
        { status: 400 }
      );
    }

    // TODO: Insert into Supabase appointments + send confirmation email

    return NextResponse.json({
      success: true,
      message: "Your private consultation is requested.",
      reference: `APT-${Date.now().toString(36).toUpperCase()}`,
    });
  } catch {
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}
