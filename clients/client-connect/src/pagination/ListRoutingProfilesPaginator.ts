// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListRoutingProfilesCommand,
  ListRoutingProfilesCommandInput,
  ListRoutingProfilesCommandOutput,
} from "../commands/ListRoutingProfilesCommand";
import { ConnectClient } from "../ConnectClient";
import type { ConnectPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListRoutingProfiles: (
  config: ConnectPaginationConfiguration,
  input: ListRoutingProfilesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListRoutingProfilesCommandOutput, NonNullable<ListRoutingProfilesCommandOutput["RoutingProfileSummaryList"]>[number]> = createPaginator<
  ConnectPaginationConfiguration,
  ListRoutingProfilesCommandInput,
  ListRoutingProfilesCommandOutput,
  NonNullable<ListRoutingProfilesCommandOutput["RoutingProfileSummaryList"]>[number]
>(ConnectClient, ListRoutingProfilesCommand, "NextToken", "NextToken", "MaxResults", "RoutingProfileSummaryList");
