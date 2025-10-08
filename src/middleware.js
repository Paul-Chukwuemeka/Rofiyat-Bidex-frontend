import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { jwtVerify } from "jose";

async function authenticate() {
  const cookieStore = await cookies();
  const token = cookieStore.get("user-auth")?.value;
  if (!token) return { token: null, payload: null };

  const { payload } = await jwtVerify(
    token,
    new TextEncoder().encode(process.env.JWT_SECRET)
  );

  return { token, payload };
}

export async function middleware(request) {
  const { token, payload } = await authenticate();
  if (!token) {
    return NextResponse.redirect(new URL("/auth/login", request.url));
  }

  if (payload.role == "admin" && !request.url.includes("/admin")) {
    return NextResponse.redirect(new URL("/admin", request.url));
  }
  return NextResponse.next();
}



export const config = {
  matcher: ["/((?!auth|api|_next/static|_next/image|favicon.ico).*)"],
};
