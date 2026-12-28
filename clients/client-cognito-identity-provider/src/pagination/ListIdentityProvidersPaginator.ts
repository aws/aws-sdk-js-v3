// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { CognitoIdentityProviderClient } from "../CognitoIdentityProviderClient";
import {
  ListIdentityProvidersCommand,
  ListIdentityProvidersCommandInput,
  ListIdentityProvidersCommandOutput,
} from "../commands/ListIdentityProvidersCommand";
import type { CognitoIdentityProviderPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListIdentityProviders: (
  config: CognitoIdentityProviderPaginationConfiguration,
  input: ListIdentityProvidersCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListIdentityProvidersCommandOutput, NonNullable<ListIdentityProvidersCommandOutput["Providers"]>[number]> = createPaginator<
  CognitoIdentityProviderPaginationConfiguration,
  ListIdentityProvidersCommandInput,
  ListIdentityProvidersCommandOutput,
  NonNullable<ListIdentityProvidersCommandOutput["Providers"]>[number]
>(CognitoIdentityProviderClient, ListIdentityProvidersCommand, "NextToken", "NextToken", "MaxResults", "Providers");
