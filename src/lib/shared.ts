// A reading that arrives inside a link (/open#<data>), e.g. from the Nano
// Telegram bot. The text rides in the URL fragment, which the browser never
// sends to the server, deflated and base64url-encoded so a short piece fits
// comfortably in a Telegram button.

export type SharedReading = { title: string; text: string };

function toBase64Url(bytes: Uint8Array): string {
  let s = "";
  for (const b of bytes) s += String.fromCharCode(b);
  return btoa(s).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

function fromBase64Url(data: string): Uint8Array<ArrayBuffer> {
  const s = atob(data.replace(/-/g, "+").replace(/_/g, "/"));
  return Uint8Array.from(s, (c) => c.charCodeAt(0));
}

async function pipe(bytes: Uint8Array<ArrayBuffer>, stream: CompressionStream | DecompressionStream): Promise<Uint8Array> {
  const out = new Blob([bytes]).stream().pipeThrough(stream);
  return new Uint8Array(await new Response(out).arrayBuffer());
}

export async function encodeShared(reading: SharedReading): Promise<string> {
  const json = new TextEncoder().encode(JSON.stringify({ t: reading.title, x: reading.text }));
  return toBase64Url(await pipe(json, new CompressionStream("deflate-raw")));
}

/** The reading in a link's fragment, or null if it's missing or garbled. */
export async function decodeShared(data: string): Promise<SharedReading | null> {
  try {
    const json = new TextDecoder().decode(await pipe(fromBase64Url(data), new DecompressionStream("deflate-raw")));
    const { t, x } = JSON.parse(json);
    if (typeof x !== "string" || !x.trim()) return null;
    return { title: typeof t === "string" && t.trim() ? t.trim().slice(0, 120) : "Shared reading", text: x.slice(0, 200_000) };
  } catch {
    return null;
  }
}
