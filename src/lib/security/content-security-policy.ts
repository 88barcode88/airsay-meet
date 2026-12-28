const SONIOX_SOURCES = "https://*.soniox.com wss://*.soniox.com";

// getSupabaseSources lists the project origin, its dedicated upload host and the matching websocket origin.
function getSupabaseSources(supabaseUrl: string | undefined) {
  if (!supabaseUrl || !URL.canParse(supabaseUrl)) return [];
  const url = new URL(supabaseUrl);
  const hosted = url.hostname.match(/^([^.]+)\.supabase\.co$/);
  return [
    url.origin,
    url.origin.replace(/^http/, "ws"),
    ...(hosted ? [`https://${hosted[1]}.storage.supabase.co`] : [])
  ];
}

// createContentSecurityPolicy allows only the app itself, its Supabase project and Soniox; scripts need the request nonce.
export function createContentSecurityPolicy(input: {
  development?: boolean;
  nonce: string;
  pathname: string;
  supabaseUrl?: string;
}) {
  const supabase = getSupabaseSources(input.supabaseUrl).join(" ");
  // Browsers apply form-action to redirects too, and OAuth consent ends on the approved client's own address.
  const isOAuthConsent = input.pathname === "/mcp" || input.pathname.startsWith("/mcp/");

  return [
    "default-src 'self'",
    `script-src 'self' 'nonce-${input.nonce}' 'strict-dynamic'${input.development ? " 'unsafe-eval'" : ""}`,
    "style-src 'self' 'unsafe-inline'",
    "img-src 'self' data: blob:",
    "font-src 'self' data:",
    `connect-src 'self' ${supabase} ${SONIOX_SOURCES}${input.development ? " ws://localhost:* ws://127.0.0.1:*" : ""}`,
    `media-src 'self' blob: ${supabase}`,
    "worker-src 'self' blob:",
    "manifest-src 'self'",
    "object-src 'none'",
    "frame-src 'none'",
    "frame-ancestors 'none'",
    "base-uri 'self'",
    ...(isOAuthConsent ? [] : ["form-action 'self'"])
  ].map((directive) => directive.replace(/\s+/g, " ").trim()).join("; ");
}
