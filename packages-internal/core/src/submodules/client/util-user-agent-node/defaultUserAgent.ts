import type { Provider, UserAgent } from "@smithy/types";
import { platform, release } from "node:os";
import { env } from "node:process";

import { getRuntimeUserAgentPair } from "./getRuntimeUserAgentPair";
import { isCrtAvailable } from "./is-crt-available";

/**
 * @internal
 */
export { crtAvailability } from "./crt-availability";

/**
 * @internal
 */
export interface DefaultUserAgentOptions {
  serviceId?: string;
  clientVersion: string;
}

/**
 * @internal
 */
export interface PreviouslyResolved {
  userAgentAppId: Provider<string | undefined>;
}

/**
 * Collect metrics from runtime to put into user agent.
 * @internal
 */
export const createDefaultUserAgentProvider = ({ serviceId, clientVersion }: DefaultUserAgentOptions) => {
  const runtimeUserAgentPair = getRuntimeUserAgentPair();
  // The user agent only changes with these inputs, so the same array is returned while they stay the same.
  let resolved: { key: string; userAgent: UserAgent } | undefined;

  return async (config?: PreviouslyResolved) => {
    const crtAvailable = isCrtAvailable();
    const appId = await config?.userAgentAppId?.();
    const key = `${crtAvailable ? 1 : 0}\0${env.AWS_EXECUTION_ENV ?? ""}\0${appId ?? ""}`;
    if (resolved?.key === key) {
      return resolved.userAgent;
    }

    const sections: UserAgent = [
      // sdk-metadata
      ["aws-sdk-js", clientVersion],
      // ua-metadata
      ["ua", "2.1"],
      // os-metadata
      [`os/${platform()}`, release()],
      // language-metadata
      // ECMAScript edition doesn't matter in JS, so no version needed.
      ["lang/js"],
      runtimeUserAgentPair,
    ];

    if (crtAvailable) {
      sections.push(crtAvailable);
    }

    if (serviceId) {
      // api-metadata
      // service Id may not appear in non-AWS clients
      sections.push([`api/${serviceId}`, clientVersion]);
    }

    if (env.AWS_EXECUTION_ENV) {
      // env-metadata
      sections.push([`exec-env/${env.AWS_EXECUTION_ENV}`]);
    }

    const resolvedUserAgent: UserAgent = appId ? [...sections, [`app/${appId}`]] : [...sections];
    resolved = { key, userAgent: resolvedUserAgent };
    return resolvedUserAgent;
  };
};

/**
 * @internal
 * @deprecated use createDefaultUserAgentProvider
 */
export const defaultUserAgent = createDefaultUserAgentProvider;
