// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListEngagementByAcceptingInvitationTasksCommand,
  ListEngagementByAcceptingInvitationTasksCommandInput,
  ListEngagementByAcceptingInvitationTasksCommandOutput,
} from "../commands/ListEngagementByAcceptingInvitationTasksCommand";
import { PartnerCentralSellingClient } from "../PartnerCentralSellingClient";
import type { PartnerCentralSellingPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListEngagementByAcceptingInvitationTasks: (
  config: PartnerCentralSellingPaginationConfiguration,
  input: ListEngagementByAcceptingInvitationTasksCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListEngagementByAcceptingInvitationTasksCommandOutput, NonNullable<ListEngagementByAcceptingInvitationTasksCommandOutput["TaskSummaries"]>[number]> = createPaginator<
  PartnerCentralSellingPaginationConfiguration,
  ListEngagementByAcceptingInvitationTasksCommandInput,
  ListEngagementByAcceptingInvitationTasksCommandOutput,
  NonNullable<ListEngagementByAcceptingInvitationTasksCommandOutput["TaskSummaries"]>[number]
>(PartnerCentralSellingClient, ListEngagementByAcceptingInvitationTasksCommand, "NextToken", "NextToken", "MaxResults", "TaskSummaries");
