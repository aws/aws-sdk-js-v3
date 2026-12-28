// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListAssetModelCompositeModelsCommand,
  ListAssetModelCompositeModelsCommandInput,
  ListAssetModelCompositeModelsCommandOutput,
} from "../commands/ListAssetModelCompositeModelsCommand";
import { IoTSiteWiseClient } from "../IoTSiteWiseClient";
import type { IoTSiteWisePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListAssetModelCompositeModels: (
  config: IoTSiteWisePaginationConfiguration,
  input: ListAssetModelCompositeModelsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListAssetModelCompositeModelsCommandOutput, NonNullable<ListAssetModelCompositeModelsCommandOutput["assetModelCompositeModelSummaries"]>[number]> = createPaginator<
  IoTSiteWisePaginationConfiguration,
  ListAssetModelCompositeModelsCommandInput,
  ListAssetModelCompositeModelsCommandOutput,
  NonNullable<ListAssetModelCompositeModelsCommandOutput["assetModelCompositeModelSummaries"]>[number]
>(IoTSiteWiseClient, ListAssetModelCompositeModelsCommand, "nextToken", "nextToken", "maxResults", "assetModelCompositeModelSummaries");
