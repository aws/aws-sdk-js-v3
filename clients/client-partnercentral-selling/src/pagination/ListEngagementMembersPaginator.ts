// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListEngagementMembersCommand,
  ListEngagementMembersCommandInput,
  ListEngagementMembersCommandOutput,
} from "../commands/ListEngagementMembersCommand";
import { PartnerCentralSellingClient } from "../PartnerCentralSellingClient";
import type { PartnerCentralSellingPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListEngagementMembers: (
  config: PartnerCentralSellingPaginationConfiguration,
  input: ListEngagementMembersCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListEngagementMembersCommandOutput, NonNullable<ListEngagementMembersCommandOutput["EngagementMemberList"]>[number]> = createPaginator<
  PartnerCentralSellingPaginationConfiguration,
  ListEngagementMembersCommandInput,
  ListEngagementMembersCommandOutput,
  NonNullable<ListEngagementMembersCommandOutput["EngagementMemberList"]>[number]
>(PartnerCentralSellingClient, ListEngagementMembersCommand, "NextToken", "NextToken", "MaxResults", "EngagementMemberList");
