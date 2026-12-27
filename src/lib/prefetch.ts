import { assetUrl } from "@/lib/base-path";
import { DICTIONARY_URL } from "@/lib/dictionary";
import { downloadAhead } from "@/lib/download";

// Kuromoji's dictionary files (see scripts/copy-kuromoji-dict.mjs).
const TOKENIZER_FILES = [
  "base", "check", "tid", "tid_pos", "tid_map", "cc", "unk", "unk_pos", "unk_map", "unk_char", "unk_compat", "unk_invoke",
];

/**
 * Fetches what the reader needs before it can show a book, without unzipping
 * or building anything yet. Done when everything has arrived (or failed).
 * Kept apart from tokenizer.ts so the library page doesn't have to load
 * kuromoji itself.
 */
export async function prefetchReaderFiles(): Promise<void> {
  await Promise.all([
    ...TOKENIZER_FILES.map((name) => downloadAhead(assetUrl(`/dict/${name}.dat.gz`))),
    downloadAhead(DICTIONARY_URL),
  ]);
}
