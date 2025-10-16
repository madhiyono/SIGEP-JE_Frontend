import { NextResponse } from "next/server";
import jwt from "jsonwebtoken";

export function middleware(request) {
  if (request.nextUrl.pathname.startsWith("/dashboard")) {
    if (!request.cookies.has("token")) {
      return NextResponse.redirect(new URL("/auth/login", request.url));
    }
  }

  if (request.nextUrl.pathname.startsWith("/layanan")) {
    if (!request.cookies.has("token")) {
      return NextResponse.redirect(new URL("/auth/login", request.url));
    }
  }

  if (request.nextUrl.pathname.startsWith("/auth")) {
    if (request.cookies.has("token")) {
      const token = request.cookies.get("token");
      const tokenInfo = jwt.decode(token.value);
      if (tokenInfo.role === "Admin") {
        return NextResponse.redirect(new URL("/dashboard/admin", request.url));
      } else {
        return NextResponse.redirect(new URL("/dashboard/user", request.url));
      }
    }
  }

  if (request.cookies.has("token")) {
    const token = request.cookies.get("token");
    const tokenInfo = jwt.decode(token.value);
    if (
      request.nextUrl.pathname.startsWith("/dashboard/user") &&
      tokenInfo.role === "Admin"
    ) {
      return NextResponse.redirect(new URL("/dashboard/admin", request.url));
    }

    if (
      request.nextUrl.pathname.startsWith("/dashboard/admin") &&
      (tokenInfo.role === "User" || tokenInfo.role === "Pendeta")
    ) {
      return NextResponse.redirect(new URL("/dashboard/user", request.url));
    }

    if (
      request.nextUrl.pathname.startsWith("/layanan/baptis") &&
      tokenInfo.baptis &&
      tokenInfo.role === "Admin"
    ) {
      return NextResponse.redirect(new URL("/dashboard/admin", request.url));
    }

    if (
      request.nextUrl.pathname.startsWith("/layanan/pernikahan") &&
      tokenInfo.pernikahan &&
      tokenInfo.role === "Admin"
    ) {
      return NextResponse.redirect(new URL("/dashboard/admin", request.url));
    }

    if (
      request.nextUrl.pathname.startsWith("/layanan/baptis") &&
      tokenInfo.baptis &&
      (tokenInfo.role === "User" || tokenInfo.role === "Pendeta")
    ) {
      return NextResponse.redirect(
        new URL("/dashboard/user/layanan", request.url)
      );
    }

    if (
      request.nextUrl.pathname.startsWith("/layanan/pernikahan") &&
      tokenInfo.pernikahan &&
      (tokenInfo.role === "User" || tokenInfo.role === "Pendeta")
    ) {
      return NextResponse.redirect(
        new URL("/dashboard/user/layanan", request.url)
      );
    }
  }
}
