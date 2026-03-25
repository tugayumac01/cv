import { NextRequest, NextResponse } from "next/server";
import { verifySessionToken, getSessionName } from "@/lib/admin-auth";
import { deletePost, updatePost } from "@/lib/blog-store";

function isAuthed(request: NextRequest): boolean {
  const token = request.cookies.get(getSessionName())?.value;
  return verifySessionToken(token);
}

export async function PATCH(
  request: NextRequest,
  context: { params: Promise<{ slug: string }> },
) {
  if (!isAuthed(request)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { slug } = await context.params;
  const body = await request.json().catch(() => null);

  const post = await updatePost(slug, {
    title: typeof body?.title === "string" ? body.title : undefined,
    slug: typeof body?.slug === "string" ? body.slug : undefined,
    excerpt: typeof body?.excerpt === "string" ? body.excerpt : undefined,
    content: typeof body?.content === "string" ? body.content : undefined,
    tags: Array.isArray(body?.tags) ? body.tags.map(String) : undefined,
    published: typeof body?.published === "boolean" ? body.published : undefined,
  });

  if (!post) {
    return NextResponse.json({ error: "Post not found" }, { status: 404 });
  }

  return NextResponse.json({ post });
}

export async function DELETE(
  request: NextRequest,
  context: { params: Promise<{ slug: string }> },
) {
  if (!isAuthed(request)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { slug } = await context.params;
  const deleted = await deletePost(slug);

  if (!deleted) {
    return NextResponse.json({ error: "Post not found" }, { status: 404 });
  }

  return NextResponse.json({ success: true });
}
