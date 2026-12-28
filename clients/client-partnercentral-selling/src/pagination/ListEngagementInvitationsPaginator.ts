// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListEngagementInvitationsCommand,
  ListEngagementInvitationsCommandInput,
  ListEngagementInvitationsCommandOutput,
} from "../commands/ListEngagementInvitationsCommand";
import { PartnerCentralSellingClient } from "../PartnerCentralSellingClient";
import type { PartnerCentralSellingPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListEngagementInvitations: (
  config: PartnerCentralSellingPaginationConfiguration,
  input: ListEngagementInvitationsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListEngagementInvitationsCommandOutput, NonNullable<ListEngagementInvitationsCommandOutput["EngagementInvitationSummaries"]>[number]> = createPaginator<
  PartnerCentralSellingPaginationConfiguration,
  ListEngagementInvitationsCommandInput,
  ListEngagementInvitationsCommandOutput,
  NonNullable<ListEngagementInvitationsCommandOutput["EngagementInvitationSummaries"]>[number]
>(PartnerCentralSellingClient, ListEngagementInvitationsCommand, "NextToken", "NextToken", "MaxResults", "EngagementInvitationSummaries");
