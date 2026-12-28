// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListProjectAssetsCommand,
  ListProjectAssetsCommandInput,
  ListProjectAssetsCommandOutput,
} from "../commands/ListProjectAssetsCommand";
import { IoTSiteWiseClient } from "../IoTSiteWiseClient";
import type { IoTSiteWisePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListProjectAssets: (
  config: IoTSiteWisePaginationConfiguration,
  input: ListProjectAssetsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListProjectAssetsCommandOutput, NonNullable<ListProjectAssetsCommandOutput["assetIds"]>[number]> = createPaginator<
  IoTSiteWisePaginationConfiguration,
  ListProjectAssetsCommandInput,
  ListProjectAssetsCommandOutput,
  NonNullable<ListProjectAssetsCommandOutput["assetIds"]>[number]
>(IoTSiteWiseClient, ListProjectAssetsCommand, "nextToken", "nextToken", "maxResults", "assetIds");
