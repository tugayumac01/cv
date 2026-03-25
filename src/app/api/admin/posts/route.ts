import { NextRequest, NextResponse } from "next/server";
import { verifySessionToken, getSessionName } from "@/lib/admin-auth";
import { createPost, getAllPosts } from "@/lib/blog-store";

function isAuthed(request: NextRequest): boolean {
  const token = request.cookies.get(getSessionName())?.value;
  return verifySessionToken(token);
}

export async function GET(request: NextRequest) {
  if (!isAuthed(request)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const posts = await getAllPosts();
  return NextResponse.json({ posts });
}

export async function POST(request: NextRequest) {
  if (!isAuthed(request)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await request.json().catch(() => null);
  if (!body?.title || !body?.excerpt || !body?.content) {
    return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
  }

  const post = await createPost({
    title: String(body.title),
    slug: body.slug ? String(body.slug) : undefined,
    excerpt: String(body.excerpt),
    content: String(body.content),
    tags: Array.isArray(body.tags) ? body.tags.map(String) : [],
    published: Boolean(body.published),
  });

  return NextResponse.json({ post });
}
