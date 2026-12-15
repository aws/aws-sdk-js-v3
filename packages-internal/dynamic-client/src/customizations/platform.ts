/**
 * Defaults that differ between Node.js and browsers.
 *
 * @internal
 */
export interface Platform {
  runtime: string;
  requestHandler(): Promise<{ createRequestHandler: () => any; streamCollector: any }>;
  credentialDefaultProvider(): Promise<((init: any) => any) | undefined>;
  /**
   * @param webSocket - whether the service sends event streams over WebSocket
   *   in browsers.
   */
  eventStreamPayloadHandlerProvider(webSocket: boolean): Promise<any | undefined>;
  bodyChecksumGenerator(): Promise<any>;
  streamHasher(checksum: { blobHasher: any; readableStreamHasher: any }): any;
  wrapsWebSocketHandler: boolean;
}

/**
 * Node.js platform defaults. `platform.browser.ts` replaces this module through
 * the package.json `browser` field, so browser bundles do not see these imports.
 *
 * @internal
 */
export const platform: Platform = {
  runtime: "node",
  requestHandler: async () => {
    const { NodeHttpHandler, streamCollector } = await import("@smithy/node-http-handler");
    return { createRequestHandler: () => NodeHttpHandler.create(), streamCollector };
  },
  credentialDefaultProvider: async () => (await import("@aws-sdk/credential-provider-node")).defaultProvider,
  eventStreamPayloadHandlerProvider: async () =>
    (await import("@aws-sdk/eventstream-handler-node")).eventStreamPayloadHandlerProvider,
  bodyChecksumGenerator: async () => (await import("@aws-sdk/body-checksum-node")).bodyChecksumGenerator,
  streamHasher: (checksum: { blobHasher: any; readableStreamHasher: any }) => checksum.readableStreamHasher,
  wrapsWebSocketHandler: false,
};
