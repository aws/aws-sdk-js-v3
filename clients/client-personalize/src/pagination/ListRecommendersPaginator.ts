// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListRecommendersCommand,
  ListRecommendersCommandInput,
  ListRecommendersCommandOutput,
} from "../commands/ListRecommendersCommand";
import { PersonalizeClient } from "../PersonalizeClient";
import type { PersonalizePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListRecommenders: (
  config: PersonalizePaginationConfiguration,
  input: ListRecommendersCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListRecommendersCommandOutput, NonNullable<ListRecommendersCommandOutput["recommenders"]>[number]> = createPaginator<
  PersonalizePaginationConfiguration,
  ListRecommendersCommandInput,
  ListRecommendersCommandOutput,
  NonNullable<ListRecommendersCommandOutput["recommenders"]>[number]
>(PersonalizeClient, ListRecommendersCommand, "nextToken", "nextToken", "maxResults", "recommenders");
