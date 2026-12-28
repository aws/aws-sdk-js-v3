// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListTrafficDistributionGroupUsersCommand,
  ListTrafficDistributionGroupUsersCommandInput,
  ListTrafficDistributionGroupUsersCommandOutput,
} from "../commands/ListTrafficDistributionGroupUsersCommand";
import { ConnectClient } from "../ConnectClient";
import type { ConnectPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListTrafficDistributionGroupUsers: (
  config: ConnectPaginationConfiguration,
  input: ListTrafficDistributionGroupUsersCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListTrafficDistributionGroupUsersCommandOutput, NonNullable<ListTrafficDistributionGroupUsersCommandOutput["TrafficDistributionGroupUserSummaryList"]>[number]> = createPaginator<
  ConnectPaginationConfiguration,
  ListTrafficDistributionGroupUsersCommandInput,
  ListTrafficDistributionGroupUsersCommandOutput,
  NonNullable<ListTrafficDistributionGroupUsersCommandOutput["TrafficDistributionGroupUserSummaryList"]>[number]
>(ConnectClient, ListTrafficDistributionGroupUsersCommand, "NextToken", "NextToken", "MaxResults", "TrafficDistributionGroupUserSummaryList");
