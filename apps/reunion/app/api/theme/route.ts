import { NextResponse } from "next/server";
import { getThemeState, setThemeState } from "@/lib/theme-store";

export const dynamic = "force-dynamic";

export async function GET() {
  return NextResponse.json(getThemeState());
}

export async function POST(request: Request) {
  const body = (await request.json()) as { isDark?: boolean };
  if (typeof body.isDark !== "boolean") {
    return NextResponse.json({ error: "isDark boolean required" }, { status: 400 });
  }
  return NextResponse.json(setThemeState(body.isDark));
}
