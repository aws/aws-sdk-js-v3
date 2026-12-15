// Node.js module hooks that log each loaded file of the bundle directory.
// mnemonist/lru-cache is mapped because the rollup bundle leaves the CommonJS
// package external, and Node.js ESM resolution needs the extension.
export async function resolve(specifier, context, next) {
  return next(specifier === "mnemonist/lru-cache" ? "mnemonist/lru-cache.js" : specifier, context);
}
export async function load(url, context, next) {
  if (url.startsWith(process.env.BUNDLE_URL)) {
    process.stdout.write("LOAD " + url.slice(process.env.BUNDLE_URL.length) + "\n");
  }
  return next(url, context);
}
