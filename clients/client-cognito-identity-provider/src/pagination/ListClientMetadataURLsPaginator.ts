// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { CognitoIdentityProviderClient } from "../CognitoIdentityProviderClient";
import {
  ListClientMetadataURLsCommand,
  ListClientMetadataURLsCommandInput,
  ListClientMetadataURLsCommandOutput,
} from "../commands/ListClientMetadataURLsCommand";
import type { CognitoIdentityProviderPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListClientMetadataURLs: (
  config: CognitoIdentityProviderPaginationConfiguration,
  input: ListClientMetadataURLsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListClientMetadataURLsCommandOutput, NonNullable<ListClientMetadataURLsCommandOutput["ClientMetadataURLs"]>[number]> = createPaginator<
  CognitoIdentityProviderPaginationConfiguration,
  ListClientMetadataURLsCommandInput,
  ListClientMetadataURLsCommandOutput,
  NonNullable<ListClientMetadataURLsCommandOutput["ClientMetadataURLs"]>[number]
>(CognitoIdentityProviderClient, ListClientMetadataURLsCommand, "NextToken", "NextToken", "MaxResults", "ClientMetadataURLs");
