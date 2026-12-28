// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListRecommendersCommand,
  ListRecommendersCommandInput,
  ListRecommendersCommandOutput,
} from "../commands/ListRecommendersCommand";
import { CustomerProfilesClient } from "../CustomerProfilesClient";
import type { CustomerProfilesPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListRecommenders: (
  config: CustomerProfilesPaginationConfiguration,
  input: ListRecommendersCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListRecommendersCommandOutput, NonNullable<ListRecommendersCommandOutput["Recommenders"]>[number]> = createPaginator<
  CustomerProfilesPaginationConfiguration,
  ListRecommendersCommandInput,
  ListRecommendersCommandOutput,
  NonNullable<ListRecommendersCommandOutput["Recommenders"]>[number]
>(CustomerProfilesClient, ListRecommendersCommand, "NextToken", "NextToken", "MaxResults", "Recommenders");
