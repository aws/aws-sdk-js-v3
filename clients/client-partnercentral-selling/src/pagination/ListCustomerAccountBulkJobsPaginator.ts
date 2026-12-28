// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListCustomerAccountBulkJobsCommand,
  ListCustomerAccountBulkJobsCommandInput,
  ListCustomerAccountBulkJobsCommandOutput,
} from "../commands/ListCustomerAccountBulkJobsCommand";
import { PartnerCentralSellingClient } from "../PartnerCentralSellingClient";
import type { PartnerCentralSellingPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListCustomerAccountBulkJobs: (
  config: PartnerCentralSellingPaginationConfiguration,
  input: ListCustomerAccountBulkJobsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListCustomerAccountBulkJobsCommandOutput, NonNullable<ListCustomerAccountBulkJobsCommandOutput["items"]>[number]> = createPaginator<
  PartnerCentralSellingPaginationConfiguration,
  ListCustomerAccountBulkJobsCommandInput,
  ListCustomerAccountBulkJobsCommandOutput,
  NonNullable<ListCustomerAccountBulkJobsCommandOutput["items"]>[number]
>(PartnerCentralSellingClient, ListCustomerAccountBulkJobsCommand, "NextToken", "NextToken", "MaxResults", "items");
