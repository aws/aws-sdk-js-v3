// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListOpportunityBulkJobsCommand,
  ListOpportunityBulkJobsCommandInput,
  ListOpportunityBulkJobsCommandOutput,
} from "../commands/ListOpportunityBulkJobsCommand";
import { PartnerCentralSellingClient } from "../PartnerCentralSellingClient";
import type { PartnerCentralSellingPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListOpportunityBulkJobs: (
  config: PartnerCentralSellingPaginationConfiguration,
  input: ListOpportunityBulkJobsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListOpportunityBulkJobsCommandOutput, NonNullable<ListOpportunityBulkJobsCommandOutput["OpportunityBulkJobSummaries"]>[number]> = createPaginator<
  PartnerCentralSellingPaginationConfiguration,
  ListOpportunityBulkJobsCommandInput,
  ListOpportunityBulkJobsCommandOutput,
  NonNullable<ListOpportunityBulkJobsCommandOutput["OpportunityBulkJobSummaries"]>[number]
>(PartnerCentralSellingClient, ListOpportunityBulkJobsCommand, "NextToken", "NextToken", "MaxResults", "OpportunityBulkJobSummaries");
