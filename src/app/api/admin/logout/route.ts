import { NextResponse } from "next/server";
import { getSessionName } from "@/lib/admin-auth";

export async function POST() {
  const response = NextResponse.json({ success: true });
  response.cookies.set({
    name: getSessionName(),
    value: "",
    maxAge: 0,
    path: "/",
  });
  return response;
}
