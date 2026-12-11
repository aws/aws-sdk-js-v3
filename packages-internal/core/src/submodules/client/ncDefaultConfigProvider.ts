import { CREDENTIAL_REQUEST_TIMEOUT } from "./credentialRequestTimeout";

/**
 * Default request handler options of a nested client: the client's defaults mode options with a 60 second
 * request timeout, so a credential source that accepts the connection but never responds fails instead of
 * hanging credential resolution. The Node.js handler only throws on a request timeout with
 * throwOnRequestTimeout.
 *
 * @param defaultConfigProvider - resolves the client's defaults mode options.
 *
 * @internal
 */
export const ncDefaultConfigProvider =
  <T extends object>(defaultConfigProvider: () => Promise<T>) =>
  async () => ({
    ...(await defaultConfigProvider()),
    requestTimeout: CREDENTIAL_REQUEST_TIMEOUT,
    throwOnRequestTimeout: true,
  });
