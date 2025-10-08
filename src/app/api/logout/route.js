import { NextResponse } from "next/server";
import { cookies } from "next/headers";

export async function POST(request) {
  const cookieStore = await cookies();
  cookieStore.delete("user-auth");

  return NextResponse.redirect(new URL("/auth/login", request.url));
}
