import type { NextRequest } from "next/server";
import { auth0 } from "./lib/auth0";

export async function middleware(request: NextRequest) {
  const data = auth0.middleware(request);
  console.log(data);
  return data;
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico, sitemap.xml, robots.txt (metadata files)
     * * and the /dashboard path
     */
    "/((?!_next/static|_next/image|favicon.ico|sitemap.xml|robots.txt).*)",

    "/dashboard",
  ],
};
