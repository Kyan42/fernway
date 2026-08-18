import { NextResponse } from "next/server";
import { cookies } from "next/headers";

const SESSION_COOKIE = "fernway_admin";

export async function GET() {
  const jar = await cookies();
  if (jar.get(SESSION_COOKIE)?.value === "1") {
    return NextResponse.json({ ok: true });
  }
  return NextResponse.json({ error: "Not signed in" }, { status: 401 });
}

export async function POST(request: Request) {
  const { password } = await request.json();
  const expected = process.env.FERNWAY_ADMIN_PASSWORD;

  if (!expected) {
    return NextResponse.json(
      { error: "Admin access is not configured on this environment" },
      { status: 503 },
    );
  }

  if (password !== expected) {
    return NextResponse.json({ error: "Wrong password" }, { status: 401 });
  }

  const jar = await cookies();
  jar.set(SESSION_COOKIE, "1", { httpOnly: true, sameSite: "lax", path: "/" });
  return NextResponse.json({ ok: true });
}
