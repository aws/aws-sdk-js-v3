// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListEngagementFromOpportunityTasksCommand,
  ListEngagementFromOpportunityTasksCommandInput,
  ListEngagementFromOpportunityTasksCommandOutput,
} from "../commands/ListEngagementFromOpportunityTasksCommand";
import { PartnerCentralSellingClient } from "../PartnerCentralSellingClient";
import type { PartnerCentralSellingPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListEngagementFromOpportunityTasks: (
  config: PartnerCentralSellingPaginationConfiguration,
  input: ListEngagementFromOpportunityTasksCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListEngagementFromOpportunityTasksCommandOutput, NonNullable<ListEngagementFromOpportunityTasksCommandOutput["TaskSummaries"]>[number]> = createPaginator<
  PartnerCentralSellingPaginationConfiguration,
  ListEngagementFromOpportunityTasksCommandInput,
  ListEngagementFromOpportunityTasksCommandOutput,
  NonNullable<ListEngagementFromOpportunityTasksCommandOutput["TaskSummaries"]>[number]
>(PartnerCentralSellingClient, ListEngagementFromOpportunityTasksCommand, "NextToken", "NextToken", "MaxResults", "TaskSummaries");
