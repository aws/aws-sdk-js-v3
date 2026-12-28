// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListRecommendationsCommand,
  ListRecommendationsCommandInput,
  ListRecommendationsCommandOutput,
} from "../commands/ListRecommendationsCommand";
import { RedshiftClient } from "../RedshiftClient";
import type { RedshiftPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListRecommendations: (
  config: RedshiftPaginationConfiguration,
  input: ListRecommendationsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListRecommendationsCommandOutput, NonNullable<ListRecommendationsCommandOutput["Recommendations"]>[number]> = createPaginator<
  RedshiftPaginationConfiguration,
  ListRecommendationsCommandInput,
  ListRecommendationsCommandOutput,
  NonNullable<ListRecommendationsCommandOutput["Recommendations"]>[number]
>(RedshiftClient, ListRecommendationsCommand, "Marker", "Marker", "MaxRecords", "Recommendations");
