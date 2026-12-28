// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListIdentityProviderConfigsCommand,
  ListIdentityProviderConfigsCommandInput,
  ListIdentityProviderConfigsCommandOutput,
} from "../commands/ListIdentityProviderConfigsCommand";
import { EKSClient } from "../EKSClient";
import type { EKSPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListIdentityProviderConfigs: (
  config: EKSPaginationConfiguration,
  input: ListIdentityProviderConfigsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListIdentityProviderConfigsCommandOutput, NonNullable<ListIdentityProviderConfigsCommandOutput["identityProviderConfigs"]>[number]> = createPaginator<
  EKSPaginationConfiguration,
  ListIdentityProviderConfigsCommandInput,
  ListIdentityProviderConfigsCommandOutput,
  NonNullable<ListIdentityProviderConfigsCommandOutput["identityProviderConfigs"]>[number]
>(EKSClient, ListIdentityProviderConfigsCommand, "nextToken", "nextToken", "maxResults", "identityProviderConfigs");
