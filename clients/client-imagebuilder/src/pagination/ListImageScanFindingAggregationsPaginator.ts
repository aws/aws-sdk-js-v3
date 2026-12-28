// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListImageScanFindingAggregationsCommand,
  ListImageScanFindingAggregationsCommandInput,
  ListImageScanFindingAggregationsCommandOutput,
} from "../commands/ListImageScanFindingAggregationsCommand";
import { ImagebuilderClient } from "../ImagebuilderClient";
import type { ImagebuilderPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListImageScanFindingAggregations: (
  config: ImagebuilderPaginationConfiguration,
  input: ListImageScanFindingAggregationsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListImageScanFindingAggregationsCommandOutput, NonNullable<ListImageScanFindingAggregationsCommandOutput["responses"]>[number]> = createPaginator<
  ImagebuilderPaginationConfiguration,
  ListImageScanFindingAggregationsCommandInput,
  ListImageScanFindingAggregationsCommandOutput,
  NonNullable<ListImageScanFindingAggregationsCommandOutput["responses"]>[number]
>(ImagebuilderClient, ListImageScanFindingAggregationsCommand, "nextToken", "nextToken", "", "responses");
