// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListEngagementGroupsCommand,
  ListEngagementGroupsCommandInput,
  ListEngagementGroupsCommandOutput,
} from "../commands/ListEngagementGroupsCommand";
import { PartnerCentralSellingClient } from "../PartnerCentralSellingClient";
import type { PartnerCentralSellingPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListEngagementGroups: (
  config: PartnerCentralSellingPaginationConfiguration,
  input: ListEngagementGroupsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListEngagementGroupsCommandOutput, NonNullable<ListEngagementGroupsCommandOutput["EngagementGroupSummaries"]>[number]> = createPaginator<
  PartnerCentralSellingPaginationConfiguration,
  ListEngagementGroupsCommandInput,
  ListEngagementGroupsCommandOutput,
  NonNullable<ListEngagementGroupsCommandOutput["EngagementGroupSummaries"]>[number]
>(PartnerCentralSellingClient, ListEngagementGroupsCommand, "NextToken", "NextToken", "MaxResults", "EngagementGroupSummaries");
