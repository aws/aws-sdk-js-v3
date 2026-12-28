// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListEngagementResourceAssociationsCommand,
  ListEngagementResourceAssociationsCommandInput,
  ListEngagementResourceAssociationsCommandOutput,
} from "../commands/ListEngagementResourceAssociationsCommand";
import { PartnerCentralSellingClient } from "../PartnerCentralSellingClient";
import type { PartnerCentralSellingPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListEngagementResourceAssociations: (
  config: PartnerCentralSellingPaginationConfiguration,
  input: ListEngagementResourceAssociationsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListEngagementResourceAssociationsCommandOutput, NonNullable<ListEngagementResourceAssociationsCommandOutput["EngagementResourceAssociationSummaries"]>[number]> = createPaginator<
  PartnerCentralSellingPaginationConfiguration,
  ListEngagementResourceAssociationsCommandInput,
  ListEngagementResourceAssociationsCommandOutput,
  NonNullable<ListEngagementResourceAssociationsCommandOutput["EngagementResourceAssociationSummaries"]>[number]
>(PartnerCentralSellingClient, ListEngagementResourceAssociationsCommand, "NextToken", "NextToken", "MaxResults", "EngagementResourceAssociationSummaries");
