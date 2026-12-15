import type { SourceProfileInit } from "@smithy/core/config";
import { loadSharedConfigFiles } from "@smithy/core/config";
import type { ParsedIniData } from "@smithy/types";

import { loadEmptyDaemonCredentialProfiles } from "./findEmptyDaemonCredentialProfiles";

const CREDENTIAL_DAEMON_KEY = "credential_daemon";

const getOwnSection = (data: ParsedIniData, name: string) => (Object.hasOwn(data, name) ? data[name] : undefined);

/**
 * Merges the shared config and credentials files like parseKnownFiles, with the credentials file taking
 * precedence, including for credential_daemon.
 *
 * An empty `credential_daemon =` line gives "", because the ini parser drops it.
 * @internal
 */
export const loadProfiles = async (init: SourceProfileInit = {}): Promise<ParsedIniData> => {
  const { configFile = {}, credentialsFile = {} } = (await loadSharedConfigFiles(init)) ?? {};
  const [emptyInConfig, emptyInCredentials] = await Promise.all([
    loadEmptyDaemonCredentialProfiles(init, "config"),
    loadEmptyDaemonCredentialProfiles(init, "credentials"),
  ]);

  const profiles: ParsedIniData = {};
  for (const [file, empty] of [
    [configFile, emptyInConfig],
    [credentialsFile, emptyInCredentials],
  ] as const) {
    for (const [name, section] of Object.entries(file)) {
      profiles[name] = { ...getOwnSection(profiles, name), ...section };
    }
    for (const name of empty) {
      if (getOwnSection(file, name)?.[CREDENTIAL_DAEMON_KEY] === undefined) {
        profiles[name] = { ...getOwnSection(profiles, name), [CREDENTIAL_DAEMON_KEY]: "" };
      }
    }
  }
  return profiles;
};
