// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListFindingAggregationsCommand,
  ListFindingAggregationsCommandInput,
  ListFindingAggregationsCommandOutput,
} from "../commands/ListFindingAggregationsCommand";
import { Inspector2Client } from "../Inspector2Client";
import type { Inspector2PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListFindingAggregations: (
  config: Inspector2PaginationConfiguration,
  input: ListFindingAggregationsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListFindingAggregationsCommandOutput, NonNullable<ListFindingAggregationsCommandOutput["responses"]>[number]> = createPaginator<
  Inspector2PaginationConfiguration,
  ListFindingAggregationsCommandInput,
  ListFindingAggregationsCommandOutput,
  NonNullable<ListFindingAggregationsCommandOutput["responses"]>[number]
>(Inspector2Client, ListFindingAggregationsCommand, "nextToken", "nextToken", "maxResults", "responses");
