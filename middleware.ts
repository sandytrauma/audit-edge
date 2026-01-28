import { auth } from "@/lib/auth";
import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export default auth((req) => {
  const isLoggedIn = !!req.auth;
  const { pathname } = req.nextUrl;

  // 1. Define Public Routes (Home page is now public)
  const isPublicRoute = pathname === "/";
  
  // 2. Define Auth Routes (Pages used only for signing in)
  const isAuthPage = pathname.startsWith("/login") || 
                     pathname.startsWith("/register") ||
                     pathname.startsWith("/setup");

  // 3. PROTECT DASHBOARD: If not logged in and trying to access private pages (like /clients)
  // We exclude the public root and auth pages from this check
  if (!isLoggedIn && !isPublicRoute && !isAuthPage) {
    return NextResponse.redirect(new URL("/", req.nextUrl));
  }

  // 4. REDIRECT LOGGED-IN USERS: If they are on the landing/login page, 
  // you might want them to stay there (since it's the dashboard switcher) 
  // or redirect them if they manually type /login
  if (isLoggedIn && isAuthPage) {
    return NextResponse.redirect(new URL("/", req.nextUrl));
  }

  return NextResponse.next();
});

export const config = {
  // Protects everything except static files and images
  matcher: ["/((?!api|_next/static|_next/image|favicon.ico).*)"],
};