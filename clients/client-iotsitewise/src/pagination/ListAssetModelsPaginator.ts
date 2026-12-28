// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListAssetModelsCommand,
  ListAssetModelsCommandInput,
  ListAssetModelsCommandOutput,
} from "../commands/ListAssetModelsCommand";
import { IoTSiteWiseClient } from "../IoTSiteWiseClient";
import type { IoTSiteWisePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListAssetModels: (
  config: IoTSiteWisePaginationConfiguration,
  input: ListAssetModelsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListAssetModelsCommandOutput, NonNullable<ListAssetModelsCommandOutput["assetModelSummaries"]>[number]> = createPaginator<
  IoTSiteWisePaginationConfiguration,
  ListAssetModelsCommandInput,
  ListAssetModelsCommandOutput,
  NonNullable<ListAssetModelsCommandOutput["assetModelSummaries"]>[number]
>(IoTSiteWiseClient, ListAssetModelsCommand, "nextToken", "nextToken", "maxResults", "assetModelSummaries");
