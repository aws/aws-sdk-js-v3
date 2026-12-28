// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListCustomerAccountBulkJobResultsCommand,
  ListCustomerAccountBulkJobResultsCommandInput,
  ListCustomerAccountBulkJobResultsCommandOutput,
} from "../commands/ListCustomerAccountBulkJobResultsCommand";
import { PartnerCentralSellingClient } from "../PartnerCentralSellingClient";
import type { PartnerCentralSellingPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListCustomerAccountBulkJobResults: (
  config: PartnerCentralSellingPaginationConfiguration,
  input: ListCustomerAccountBulkJobResultsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListCustomerAccountBulkJobResultsCommandOutput, NonNullable<ListCustomerAccountBulkJobResultsCommandOutput["Results"]>[number]> = createPaginator<
  PartnerCentralSellingPaginationConfiguration,
  ListCustomerAccountBulkJobResultsCommandInput,
  ListCustomerAccountBulkJobResultsCommandOutput,
  NonNullable<ListCustomerAccountBulkJobResultsCommandOutput["Results"]>[number]
>(PartnerCentralSellingClient, ListCustomerAccountBulkJobResultsCommand, "NextToken", "NextToken", "MaxResults", "Results");
