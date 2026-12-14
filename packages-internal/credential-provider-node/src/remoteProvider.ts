import { createCredentialRefreshProvider } from "@aws-sdk/core/client";
import type { FromHttpOptions } from "@aws-sdk/credential-provider-http";
import { CredentialsProviderError } from "@smithy/core/config";
import type { RemoteProviderInit } from "@smithy/credential-provider-imds";
import type { AwsCredentialIdentityProvider } from "@smithy/types";

import { memoizeChain } from "./runtime/memoize-chain";

/**
 * @internal
 */
export const ENV_IMDS_DISABLED = "AWS_EC2_METADATA_DISABLED";

/**
 * @internal
 */
export const remoteProvider = async (
  init: RemoteProviderInit | FromHttpOptions
): Promise<AwsCredentialIdentityProvider> => {
  const { ENV_CMDS_FULL_URI, ENV_CMDS_RELATIVE_URI, fromContainerMetadata, fromInstanceMetadataSource } =
    await import("@smithy/credential-provider-imds");

  if (process.env[ENV_CMDS_RELATIVE_URI] || process.env[ENV_CMDS_FULL_URI]) {
    init.logger?.debug("@aws-sdk/credential-provider-node - remoteProvider::fromHttp/fromContainerMetadata");
    const { fromHttp } = await import("@aws-sdk/credential-provider-http");
    const container = createCredentialRefreshProvider(fromContainerMetadata(init), { logger: init.logger });
    return memoizeChain([fromHttp(init), container], () => false);
  }

  if (process.env[ENV_IMDS_DISABLED] && process.env[ENV_IMDS_DISABLED] !== "false") {
    return async () => {
      throw new CredentialsProviderError("EC2 Instance Metadata Service access disabled", { logger: init.logger });
    };
  }

  init.logger?.debug("@aws-sdk/credential-provider-node - remoteProvider::fromInstanceMetadata");
  return createCredentialRefreshProvider(fromInstanceMetadataSource(init), { logger: init.logger });
};
