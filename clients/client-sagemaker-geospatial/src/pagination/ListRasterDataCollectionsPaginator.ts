// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListRasterDataCollectionsCommand,
  ListRasterDataCollectionsCommandInput,
  ListRasterDataCollectionsCommandOutput,
} from "../commands/ListRasterDataCollectionsCommand";
import { SageMakerGeospatialClient } from "../SageMakerGeospatialClient";
import type { SageMakerGeospatialPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListRasterDataCollections: (
  config: SageMakerGeospatialPaginationConfiguration,
  input: ListRasterDataCollectionsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListRasterDataCollectionsCommandOutput, NonNullable<ListRasterDataCollectionsCommandOutput["RasterDataCollectionSummaries"]>[number]> = createPaginator<
  SageMakerGeospatialPaginationConfiguration,
  ListRasterDataCollectionsCommandInput,
  ListRasterDataCollectionsCommandOutput,
  NonNullable<ListRasterDataCollectionsCommandOutput["RasterDataCollectionSummaries"]>[number]
>(SageMakerGeospatialClient, ListRasterDataCollectionsCommand, "NextToken", "NextToken", "", "RasterDataCollectionSummaries");
