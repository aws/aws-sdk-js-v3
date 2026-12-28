// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListOpportunityFromEngagementTasksCommand,
  ListOpportunityFromEngagementTasksCommandInput,
  ListOpportunityFromEngagementTasksCommandOutput,
} from "../commands/ListOpportunityFromEngagementTasksCommand";
import { PartnerCentralSellingClient } from "../PartnerCentralSellingClient";
import type { PartnerCentralSellingPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListOpportunityFromEngagementTasks: (
  config: PartnerCentralSellingPaginationConfiguration,
  input: ListOpportunityFromEngagementTasksCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListOpportunityFromEngagementTasksCommandOutput, NonNullable<ListOpportunityFromEngagementTasksCommandOutput["TaskSummaries"]>[number]> = createPaginator<
  PartnerCentralSellingPaginationConfiguration,
  ListOpportunityFromEngagementTasksCommandInput,
  ListOpportunityFromEngagementTasksCommandOutput,
  NonNullable<ListOpportunityFromEngagementTasksCommandOutput["TaskSummaries"]>[number]
>(PartnerCentralSellingClient, ListOpportunityFromEngagementTasksCommand, "NextToken", "NextToken", "MaxResults", "TaskSummaries");
