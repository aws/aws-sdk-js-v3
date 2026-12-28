// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { BillingClient } from "../BillingClient";
import {
  ListContractualInvestmentAttestationsCommand,
  ListContractualInvestmentAttestationsCommandInput,
  ListContractualInvestmentAttestationsCommandOutput,
} from "../commands/ListContractualInvestmentAttestationsCommand";
import type { BillingPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListContractualInvestmentAttestations: (
  config: BillingPaginationConfiguration,
  input: ListContractualInvestmentAttestationsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListContractualInvestmentAttestationsCommandOutput, NonNullable<ListContractualInvestmentAttestationsCommandOutput["items"]>[number]> = createPaginator<
  BillingPaginationConfiguration,
  ListContractualInvestmentAttestationsCommandInput,
  ListContractualInvestmentAttestationsCommandOutput,
  NonNullable<ListContractualInvestmentAttestationsCommandOutput["items"]>[number]
>(BillingClient, ListContractualInvestmentAttestationsCommand, "nextToken", "nextToken", "maxResults", "items");
