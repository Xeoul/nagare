// Not covered by @types/kuromoji: the class kuromoji's browser build loads its
// dictionary files with (see tokenizer.ts).
declare module "kuromoji/src/loader/BrowserDictionaryLoader" {
  type Callback = (err: unknown, buffer: ArrayBuffer | null) => void;
  const BrowserDictionaryLoader: {
    prototype: { loadArrayBuffer(url: string, callback: Callback): void };
  };
  export default BrowserDictionaryLoader;
}
