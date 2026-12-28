// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListSecurityProfilesCommand,
  ListSecurityProfilesCommandInput,
  ListSecurityProfilesCommandOutput,
} from "../commands/ListSecurityProfilesCommand";
import { ConnectClient } from "../ConnectClient";
import type { ConnectPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListSecurityProfiles: (
  config: ConnectPaginationConfiguration,
  input: ListSecurityProfilesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListSecurityProfilesCommandOutput, NonNullable<ListSecurityProfilesCommandOutput["SecurityProfileSummaryList"]>[number]> = createPaginator<
  ConnectPaginationConfiguration,
  ListSecurityProfilesCommandInput,
  ListSecurityProfilesCommandOutput,
  NonNullable<ListSecurityProfilesCommandOutput["SecurityProfileSummaryList"]>[number]
>(ConnectClient, ListSecurityProfilesCommand, "NextToken", "NextToken", "MaxResults", "SecurityProfileSummaryList");
