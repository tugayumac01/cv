import { NextRequest, NextResponse } from "next/server";
import { getSessionName, verifySessionToken } from "@/lib/admin-auth";
import { getSiteConfig, updateSiteConfig } from "@/lib/site-config-store";

function isAuthed(request: NextRequest): boolean {
  const token = request.cookies.get(getSessionName())?.value;
  return verifySessionToken(token);
}

export async function GET(request: NextRequest) {
  if (!isAuthed(request)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const config = await getSiteConfig();
  return NextResponse.json({ config });
}

export async function PUT(request: NextRequest) {
  if (!isAuthed(request)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await request.json().catch(() => null);
  if (!body?.config || typeof body.config !== "object") {
    return NextResponse.json({ error: "Invalid payload" }, { status: 400 });
  }

  await updateSiteConfig(body.config);
  return NextResponse.json({ success: true });
}
