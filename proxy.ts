import { NextResponse, type NextRequest } from "next/server";
import { getPublicEnvironmentIssues } from "@/lib/env";
import { createContentSecurityPolicy } from "@/lib/security/content-security-policy";
import { isConfigurationBypassPath, isDevelopmentWorkspaceShellFixture } from "@/lib/proxy-paths";

// proxy gives every page one fresh script nonce and the matching Content-Security-Policy.
export async function proxy(request: NextRequest) {
  const policy = createContentSecurityPolicy({
    development: process.env.NODE_ENV === "development",
    nonce: btoa(crypto.randomUUID()),
    pathname: request.nextUrl.pathname,
    supabaseUrl: process.env.NEXT_PUBLIC_SUPABASE_URL
  });
  // Next.js reads the nonce for its own scripts from this request header.
  request.headers.set("Content-Security-Policy", policy);
  const response = await routeRequest(request);
  response.headers.set("Content-Security-Policy", policy);
  return response;
}

// routeRequest exposes safe setup diagnostics before loading Supabase and otherwise refreshes auth sessions.
async function routeRequest(request: NextRequest) {
  const pathname = request.nextUrl.pathname;

  // MCP APIs and exact metadata endpoints use their own bearer/config guards before cookie redirects.
  if (pathname === "/api/mcp" || pathname.startsWith("/api/mcp/")
    || pathname === "/.well-known/oauth-protected-resource/api/mcp" || pathname === "/.well-known/oauth-authorization-server") {
    return NextResponse.next({ request });
  }

  if (isDevelopmentWorkspaceShellFixture(pathname)) {
    return NextResponse.next({ request });
  }

  const publicEnvironmentIssues = getPublicEnvironmentIssues();

  if (publicEnvironmentIssues.length > 0) {
    if (isConfigurationBypassPath(pathname)) {
      return NextResponse.next({ request });
    }

    const configurationUrl = request.nextUrl.clone();
    configurationUrl.pathname = "/configuration";
    configurationUrl.search = "";
    return NextResponse.redirect(configurationUrl);
  }

  const { updateSession } = await import("@/lib/supabase/proxy");
  return updateSession(request);
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|manifest.webmanifest|sw.js|.*\\.(?:svg|png|jpg|jpeg|gif|webp|ico)$).*)"
  ]
};
