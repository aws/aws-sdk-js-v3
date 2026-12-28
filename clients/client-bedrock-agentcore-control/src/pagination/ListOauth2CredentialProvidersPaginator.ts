// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { BedrockAgentCoreControlClient } from "../BedrockAgentCoreControlClient";
import {
  ListOauth2CredentialProvidersCommand,
  ListOauth2CredentialProvidersCommandInput,
  ListOauth2CredentialProvidersCommandOutput,
} from "../commands/ListOauth2CredentialProvidersCommand";
import type { BedrockAgentCoreControlPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListOauth2CredentialProviders: (
  config: BedrockAgentCoreControlPaginationConfiguration,
  input: ListOauth2CredentialProvidersCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListOauth2CredentialProvidersCommandOutput, NonNullable<ListOauth2CredentialProvidersCommandOutput["credentialProviders"]>[number]> = createPaginator<
  BedrockAgentCoreControlPaginationConfiguration,
  ListOauth2CredentialProvidersCommandInput,
  ListOauth2CredentialProvidersCommandOutput,
  NonNullable<ListOauth2CredentialProvidersCommandOutput["credentialProviders"]>[number]
>(BedrockAgentCoreControlClient, ListOauth2CredentialProvidersCommand, "nextToken", "nextToken", "maxResults", "credentialProviders");
