/** Files fetched ahead (still zipped) and not used yet. */
const ahead = new Map<string, Promise<ArrayBuffer>>();
/** Files already used on this visit: what's built from them stays in memory, so there's no need to fetch them ahead. */
const used = new Set<string>();

async function fetchFile(url: string): Promise<ArrayBuffer> {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`Couldn't fetch ${url}: ${res.status}`);
  return res.arrayBuffer();
}

/**
 * Fetches one of the app's own data files before it's needed. It's held here
 * until download() asks for it, rather than left to the browser's cache, which
 * may not keep files this large and would fetch them all over again. Never
 * rejects: a file that fails is fetched again when it's needed.
 */
export async function downloadAhead(url: string): Promise<void> {
  if (used.has(url)) return;
  let file = ahead.get(url);
  if (!file) {
    file = fetchFile(url);
    ahead.set(url, file);
  }
  await file.catch(() => ahead.delete(url));
}

/** Downloads one of the app's own data files, or takes over the copy already fetched (or on its way) ahead. */
export function download(url: string): Promise<ArrayBuffer> {
  const file = ahead.get(url) ?? fetchFile(url);
  ahead.delete(url);
  used.add(url);
  return file;
}
