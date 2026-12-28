// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListRecommenderFiltersCommand,
  ListRecommenderFiltersCommandInput,
  ListRecommenderFiltersCommandOutput,
} from "../commands/ListRecommenderFiltersCommand";
import { CustomerProfilesClient } from "../CustomerProfilesClient";
import type { CustomerProfilesPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListRecommenderFilters: (
  config: CustomerProfilesPaginationConfiguration,
  input: ListRecommenderFiltersCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListRecommenderFiltersCommandOutput, NonNullable<ListRecommenderFiltersCommandOutput["RecommenderFilters"]>[number]> = createPaginator<
  CustomerProfilesPaginationConfiguration,
  ListRecommenderFiltersCommandInput,
  ListRecommenderFiltersCommandOutput,
  NonNullable<ListRecommenderFiltersCommandOutput["RecommenderFilters"]>[number]
>(CustomerProfilesClient, ListRecommenderFiltersCommand, "NextToken", "NextToken", "MaxResults", "RecommenderFilters");
