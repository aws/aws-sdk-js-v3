// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListTrafficDistributionGroupsCommand,
  ListTrafficDistributionGroupsCommandInput,
  ListTrafficDistributionGroupsCommandOutput,
} from "../commands/ListTrafficDistributionGroupsCommand";
import { ConnectClient } from "../ConnectClient";
import type { ConnectPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListTrafficDistributionGroups: (
  config: ConnectPaginationConfiguration,
  input: ListTrafficDistributionGroupsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListTrafficDistributionGroupsCommandOutput, NonNullable<ListTrafficDistributionGroupsCommandOutput["TrafficDistributionGroupSummaryList"]>[number]> = createPaginator<
  ConnectPaginationConfiguration,
  ListTrafficDistributionGroupsCommandInput,
  ListTrafficDistributionGroupsCommandOutput,
  NonNullable<ListTrafficDistributionGroupsCommandOutput["TrafficDistributionGroupSummaryList"]>[number]
>(ConnectClient, ListTrafficDistributionGroupsCommand, "NextToken", "NextToken", "MaxResults", "TrafficDistributionGroupSummaryList");
