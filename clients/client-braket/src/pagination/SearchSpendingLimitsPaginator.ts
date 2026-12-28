// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { BraketClient } from "../BraketClient";
import {
  SearchSpendingLimitsCommand,
  SearchSpendingLimitsCommandInput,
  SearchSpendingLimitsCommandOutput,
} from "../commands/SearchSpendingLimitsCommand";
import type { BraketPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateSearchSpendingLimits: (
  config: BraketPaginationConfiguration,
  input: SearchSpendingLimitsCommandInput,
  ...rest: any[]
) => ItemsPaginator<SearchSpendingLimitsCommandOutput, NonNullable<SearchSpendingLimitsCommandOutput["spendingLimits"]>[number]> = createPaginator<
  BraketPaginationConfiguration,
  SearchSpendingLimitsCommandInput,
  SearchSpendingLimitsCommandOutput,
  NonNullable<SearchSpendingLimitsCommandOutput["spendingLimits"]>[number]
>(BraketClient, SearchSpendingLimitsCommand, "nextToken", "nextToken", "maxResults", "spendingLimits");
