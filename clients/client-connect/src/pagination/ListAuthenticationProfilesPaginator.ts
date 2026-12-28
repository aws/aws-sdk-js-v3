// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListAuthenticationProfilesCommand,
  ListAuthenticationProfilesCommandInput,
  ListAuthenticationProfilesCommandOutput,
} from "../commands/ListAuthenticationProfilesCommand";
import { ConnectClient } from "../ConnectClient";
import type { ConnectPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListAuthenticationProfiles: (
  config: ConnectPaginationConfiguration,
  input: ListAuthenticationProfilesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListAuthenticationProfilesCommandOutput, NonNullable<ListAuthenticationProfilesCommandOutput["AuthenticationProfileSummaryList"]>[number]> = createPaginator<
  ConnectPaginationConfiguration,
  ListAuthenticationProfilesCommandInput,
  ListAuthenticationProfilesCommandOutput,
  NonNullable<ListAuthenticationProfilesCommandOutput["AuthenticationProfileSummaryList"]>[number]
>(ConnectClient, ListAuthenticationProfilesCommand, "NextToken", "NextToken", "MaxResults", "AuthenticationProfileSummaryList");
