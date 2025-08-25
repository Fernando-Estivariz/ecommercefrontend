// middleware.js
import { NextResponse } from "next/server";

export function middleware(request) {
    const token = request.cookies.get("admin-auth")?.value;
    const url = request.nextUrl;

    if (!token && url.pathname.startsWith("/admin")) {
        const loginURL = new URL("/login", request.url);
        return NextResponse.redirect(loginURL);
    }

    return NextResponse.next();
}

// Este middleware solo se ejecuta para rutas bajo /admin
export const config = {
    matcher: ["/admin/:path*"],
};
