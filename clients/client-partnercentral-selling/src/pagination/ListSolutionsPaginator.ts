// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListSolutionsCommand,
  ListSolutionsCommandInput,
  ListSolutionsCommandOutput,
} from "../commands/ListSolutionsCommand";
import { PartnerCentralSellingClient } from "../PartnerCentralSellingClient";
import type { PartnerCentralSellingPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListSolutions: (
  config: PartnerCentralSellingPaginationConfiguration,
  input: ListSolutionsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListSolutionsCommandOutput, NonNullable<ListSolutionsCommandOutput["SolutionSummaries"]>[number]> = createPaginator<
  PartnerCentralSellingPaginationConfiguration,
  ListSolutionsCommandInput,
  ListSolutionsCommandOutput,
  NonNullable<ListSolutionsCommandOutput["SolutionSummaries"]>[number]
>(PartnerCentralSellingClient, ListSolutionsCommand, "NextToken", "NextToken", "MaxResults", "SolutionSummaries");
