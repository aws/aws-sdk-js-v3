// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { BillingClient } from "../BillingClient";
import {
  ListContractualInvestmentSummariesCommand,
  ListContractualInvestmentSummariesCommandInput,
  ListContractualInvestmentSummariesCommandOutput,
} from "../commands/ListContractualInvestmentSummariesCommand";
import type { BillingPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListContractualInvestmentSummaries: (
  config: BillingPaginationConfiguration,
  input: ListContractualInvestmentSummariesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListContractualInvestmentSummariesCommandOutput, NonNullable<ListContractualInvestmentSummariesCommandOutput["items"]>[number]> = createPaginator<
  BillingPaginationConfiguration,
  ListContractualInvestmentSummariesCommandInput,
  ListContractualInvestmentSummariesCommandOutput,
  NonNullable<ListContractualInvestmentSummariesCommandOutput["items"]>[number]
>(BillingClient, ListContractualInvestmentSummariesCommand, "nextToken", "nextToken", "maxResults", "items");
