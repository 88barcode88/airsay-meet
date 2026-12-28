import { describe, expect, it } from "vitest";
import { NextRequest } from "next/server";
import { createContentSecurityPolicy } from "@/lib/security/content-security-policy";
import { proxy } from "../../proxy";

const base = { nonce: "abc", pathname: "/recordings", supabaseUrl: "https://project.supabase.co" };

describe("content security policy", () => {
  it("allows only the app, its own Supabase project and Soniox", () => {
    const policy = createContentSecurityPolicy(base);
    expect(policy).toContain("script-src 'self' 'nonce-abc' 'strict-dynamic';");
    expect(policy).toContain("connect-src 'self' https://project.supabase.co wss://project.supabase.co https://project.storage.supabase.co https://*.soniox.com wss://*.soniox.com;");
    expect(policy).toContain("media-src 'self' blob: https://project.supabase.co");
    expect(policy).toContain("frame-ancestors 'none'");
    expect(policy).toContain("form-action 'self'");
    expect(policy).not.toMatch(/unsafe-eval|script-src[^;]*unsafe-inline|\*\.supabase/u);
  });

  it("lets OAuth consent redirect to the approved client address", () => {
    expect(createContentSecurityPolicy({ ...base, pathname: "/mcp/consent" })).not.toContain("form-action");
    expect(createContentSecurityPolicy({ ...base, pathname: "/mcpx" })).toContain("form-action 'self'");
  });

  it("supports a self-hosted Supabase and a missing configuration", () => {
    expect(createContentSecurityPolicy({ ...base, supabaseUrl: "http://127.0.0.1:54321" })).toContain("connect-src 'self' http://127.0.0.1:54321 ws://127.0.0.1:54321 ");
    expect(createContentSecurityPolicy({ ...base, supabaseUrl: undefined })).toContain("connect-src 'self' https://*.soniox.com");
  });

  it("uses a fresh nonce for every response", async () => {
    const read = async () => (await proxy(new NextRequest("https://vosio.test/configuration"))).headers.get("Content-Security-Policy");
    const [first, second] = [await read(), await read()];
    expect(first).toMatch(/'nonce-[A-Za-z0-9+/=]+'/u);
    expect(first).not.toBe(second);
  });
});
