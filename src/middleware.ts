import { NextResponse, type NextRequest } from "next/server";
import { updateSession } from "@/lib/supabase/middleware";

// Domain → Route Group mapping
// Uses rewrite (NOT redirect) to preserve SEO and URL structure
const DOMAIN_ROUTES: Record<string, string> = {
  "trovalasalute.it": "(sito1-marketplace)",
  "www.trovalasalute.it": "(sito1-marketplace)",
  "studi.trovalasalute.it": "(sito2-saas)",
  "professionisti.trovalasalute.it": "(sito3-network)",
};

const DEV_SUBDOMAIN_MAP: Record<string, string> = {
  studi: "(sito2-saas)",
  professionisti: "(sito3-network)",
};

function getRouteGroup(host: string): string {
  const cleanHost = host.split(":")[0];
  if (DOMAIN_ROUTES[cleanHost]) {
    return DOMAIN_ROUTES[cleanHost];
  }
  const subdomain = cleanHost.split(".")[0];
  if (DEV_SUBDOMAIN_MAP[subdomain]) {
    return DEV_SUBDOMAIN_MAP[subdomain];
  }
  return "(sito1-marketplace)";
}

const BYPASS_PATHS = ["/api/", "/_next/", "/favicon.ico", "/robots.txt", "/sitemap.xml"];

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (BYPASS_PATHS.some((p) => pathname.startsWith(p))) {
    return NextResponse.next();
  }

  const host = request.headers.get("host") || "localhost";
  const routeGroup = getRouteGroup(host);

  const url = request.nextUrl.clone();
  url.pathname = `/${routeGroup}${pathname}`;

  const response = NextResponse.rewrite(url);
  return updateSession(request, response);
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)",
  ],
};
