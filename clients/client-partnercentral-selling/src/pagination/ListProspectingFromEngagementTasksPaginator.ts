// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListProspectingFromEngagementTasksCommand,
  ListProspectingFromEngagementTasksCommandInput,
  ListProspectingFromEngagementTasksCommandOutput,
} from "../commands/ListProspectingFromEngagementTasksCommand";
import { PartnerCentralSellingClient } from "../PartnerCentralSellingClient";
import type { PartnerCentralSellingPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListProspectingFromEngagementTasks: (
  config: PartnerCentralSellingPaginationConfiguration,
  input: ListProspectingFromEngagementTasksCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListProspectingFromEngagementTasksCommandOutput, NonNullable<ListProspectingFromEngagementTasksCommandOutput["TaskSummaries"]>[number]> = createPaginator<
  PartnerCentralSellingPaginationConfiguration,
  ListProspectingFromEngagementTasksCommandInput,
  ListProspectingFromEngagementTasksCommandOutput,
  NonNullable<ListProspectingFromEngagementTasksCommandOutput["TaskSummaries"]>[number]
>(PartnerCentralSellingClient, ListProspectingFromEngagementTasksCommand, "NextToken", "NextToken", "MaxResults", "TaskSummaries");
