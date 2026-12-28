// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { BillingClient } from "../BillingClient";
import {
  ListContractualInvestmentsCommand,
  ListContractualInvestmentsCommandInput,
  ListContractualInvestmentsCommandOutput,
} from "../commands/ListContractualInvestmentsCommand";
import type { BillingPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListContractualInvestments: (
  config: BillingPaginationConfiguration,
  input: ListContractualInvestmentsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListContractualInvestmentsCommandOutput, NonNullable<ListContractualInvestmentsCommandOutput["items"]>[number]> = createPaginator<
  BillingPaginationConfiguration,
  ListContractualInvestmentsCommandInput,
  ListContractualInvestmentsCommandOutput,
  NonNullable<ListContractualInvestmentsCommandOutput["items"]>[number]
>(BillingClient, ListContractualInvestmentsCommand, "nextToken", "nextToken", "maxResults", "items");
