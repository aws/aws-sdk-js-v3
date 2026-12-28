// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListEngagementsCommand,
  ListEngagementsCommandInput,
  ListEngagementsCommandOutput,
} from "../commands/ListEngagementsCommand";
import { PartnerCentralSellingClient } from "../PartnerCentralSellingClient";
import type { PartnerCentralSellingPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListEngagements: (
  config: PartnerCentralSellingPaginationConfiguration,
  input: ListEngagementsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListEngagementsCommandOutput, NonNullable<ListEngagementsCommandOutput["EngagementSummaryList"]>[number]> = createPaginator<
  PartnerCentralSellingPaginationConfiguration,
  ListEngagementsCommandInput,
  ListEngagementsCommandOutput,
  NonNullable<ListEngagementsCommandOutput["EngagementSummaryList"]>[number]
>(PartnerCentralSellingClient, ListEngagementsCommand, "NextToken", "NextToken", "MaxResults", "EngagementSummaryList");
