import { NextResponse } from "next/server";
import { customJewellerySchema } from "@/lib/validations";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = customJewellerySchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Invalid payload", issues: parsed.error.flatten() },
        { status: 400 }
      );
    }

    // TODO: Upload reference images to Supabase Storage / R2
    // TODO: Insert into custom_requests + notify admin

    return NextResponse.json({
      success: true,
      message: "Your custom request has been received by our atelier.",
      reference: `CJR-${Date.now().toString(36).toUpperCase()}`,
    });
  } catch {
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}
