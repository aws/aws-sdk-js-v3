import type { Platform } from "./platform";

/**
 * Browser platform defaults, mapped over `platform.ts` by the package.json
 * `browser` field.
 *
 * @internal
 */
export const platform: Platform = {
  runtime: "browser",
  requestHandler: async () => {
    const { FetchHttpHandler, streamCollector } = await import("@smithy/fetch-http-handler");
    return { createRequestHandler: () => FetchHttpHandler.create(), streamCollector };
  },
  // Browsers have no default credential chain; callers pass `credentials`.
  credentialDefaultProvider: async () => undefined,
  eventStreamPayloadHandlerProvider: async (webSocket: boolean) =>
    webSocket ? (await import("@aws-sdk/middleware-websocket")).eventStreamPayloadHandlerProvider : undefined,
  bodyChecksumGenerator: async () => (await import("@aws-sdk/body-checksum-browser")).bodyChecksumGenerator,
  streamHasher: (checksum: { blobHasher: any; readableStreamHasher: any }) => checksum.blobHasher,
  wrapsWebSocketHandler: true,
};
