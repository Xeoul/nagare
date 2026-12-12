"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { addItem, getItem, listItems } from "@/lib/library";
import { decodeShared } from "@/lib/shared";

// Opens a reading carried in the link's fragment (/open#<data>): it's saved
// to the library like any other text (once; opening the same link again
// reuses it) and handed to the reader, so progress, furigana and lookups all
// work as usual.
export default function OpenPage() {
  const router = useRouter();
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let cancelled = false;
    void (async () => {
      const reading = await decodeShared(window.location.hash.slice(1));
      if (cancelled) return;
      if (!reading) return setFailed(true);
      const same = (await listItems()).filter((item) => item.kind === "shared" && item.title === reading.title);
      let id: string | undefined;
      for (const meta of same) if ((await getItem(meta.id))?.text === reading.text) id = meta.id;
      id ??= (await addItem({ title: reading.title, kind: "shared", text: reading.text })).id;
      if (!cancelled) router.replace(`/read?id=${encodeURIComponent(id)}`);
    })();
    return () => {
      cancelled = true;
    };
  }, [router]);

  return (
    <main className="mx-auto max-w-xl p-6 text-sm text-ink-soft">
      {failed ? (
        <p>
          This link doesn&apos;t have a reading in it, or it got cut off.{" "}
          <Link href="/library" className="underline">
            Go to the library
          </Link>
        </p>
      ) : (
        <p>Opening…</p>
      )}
    </main>
  );
}
