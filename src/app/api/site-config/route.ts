import { NextResponse } from "next/server";
import { getSiteConfig } from "@/lib/site-config-store";

export async function GET() {
  const config = await getSiteConfig().catch(() => null);

  if (!config) {
    return NextResponse.json({ error: "Could not load site config" }, { status: 500 });
  }

  return NextResponse.json({ config });
}
