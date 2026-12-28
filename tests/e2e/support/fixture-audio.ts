// Real recordings play from the Supabase origin; the Content-Security-Policy blocks audio from anywhere else.
export function fixtureAudioUrl(name: string) {
  return new URL(`/storage/v1/${name}`, process.env.NEXT_PUBLIC_SUPABASE_URL ?? "http://127.0.0.1:54321").href;
}
