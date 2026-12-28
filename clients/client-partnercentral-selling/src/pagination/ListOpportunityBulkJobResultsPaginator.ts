// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListOpportunityBulkJobResultsCommand,
  ListOpportunityBulkJobResultsCommandInput,
  ListOpportunityBulkJobResultsCommandOutput,
} from "../commands/ListOpportunityBulkJobResultsCommand";
import { PartnerCentralSellingClient } from "../PartnerCentralSellingClient";
import type { PartnerCentralSellingPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListOpportunityBulkJobResults: (
  config: PartnerCentralSellingPaginationConfiguration,
  input: ListOpportunityBulkJobResultsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListOpportunityBulkJobResultsCommandOutput, NonNullable<ListOpportunityBulkJobResultsCommandOutput["Results"]>[number]> = createPaginator<
  PartnerCentralSellingPaginationConfiguration,
  ListOpportunityBulkJobResultsCommandInput,
  ListOpportunityBulkJobResultsCommandOutput,
  NonNullable<ListOpportunityBulkJobResultsCommandOutput["Results"]>[number]
>(PartnerCentralSellingClient, ListOpportunityBulkJobResultsCommand, "NextToken", "NextToken", "MaxResults", "Results");
