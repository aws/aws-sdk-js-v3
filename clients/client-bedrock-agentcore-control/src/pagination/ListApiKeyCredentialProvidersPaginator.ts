// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { BedrockAgentCoreControlClient } from "../BedrockAgentCoreControlClient";
import {
  ListApiKeyCredentialProvidersCommand,
  ListApiKeyCredentialProvidersCommandInput,
  ListApiKeyCredentialProvidersCommandOutput,
} from "../commands/ListApiKeyCredentialProvidersCommand";
import type { BedrockAgentCoreControlPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListApiKeyCredentialProviders: (
  config: BedrockAgentCoreControlPaginationConfiguration,
  input: ListApiKeyCredentialProvidersCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListApiKeyCredentialProvidersCommandOutput, NonNullable<ListApiKeyCredentialProvidersCommandOutput["credentialProviders"]>[number]> = createPaginator<
  BedrockAgentCoreControlPaginationConfiguration,
  ListApiKeyCredentialProvidersCommandInput,
  ListApiKeyCredentialProvidersCommandOutput,
  NonNullable<ListApiKeyCredentialProvidersCommandOutput["credentialProviders"]>[number]
>(BedrockAgentCoreControlClient, ListApiKeyCredentialProvidersCommand, "nextToken", "nextToken", "maxResults", "credentialProviders");
