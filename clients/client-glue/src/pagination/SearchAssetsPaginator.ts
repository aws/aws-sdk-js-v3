// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  SearchAssetsCommand,
  SearchAssetsCommandInput,
  SearchAssetsCommandOutput,
} from "../commands/SearchAssetsCommand";
import { GlueClient } from "../GlueClient";
import type { GluePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateSearchAssets: (
  config: GluePaginationConfiguration,
  input: SearchAssetsCommandInput,
  ...rest: any[]
) => ItemsPaginator<SearchAssetsCommandOutput, NonNullable<SearchAssetsCommandOutput["Items"]>[number]> = createPaginator<
  GluePaginationConfiguration,
  SearchAssetsCommandInput,
  SearchAssetsCommandOutput,
  NonNullable<SearchAssetsCommandOutput["Items"]>[number]
>(GlueClient, SearchAssetsCommand, "NextToken", "NextToken", "MaxResults", "Items");
