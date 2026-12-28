// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  GetAssetPropertyValueHistoryCommand,
  GetAssetPropertyValueHistoryCommandInput,
  GetAssetPropertyValueHistoryCommandOutput,
} from "../commands/GetAssetPropertyValueHistoryCommand";
import { IoTSiteWiseClient } from "../IoTSiteWiseClient";
import type { IoTSiteWisePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateGetAssetPropertyValueHistory: (
  config: IoTSiteWisePaginationConfiguration,
  input: GetAssetPropertyValueHistoryCommandInput,
  ...rest: any[]
) => ItemsPaginator<GetAssetPropertyValueHistoryCommandOutput, NonNullable<GetAssetPropertyValueHistoryCommandOutput["assetPropertyValueHistory"]>[number]> = createPaginator<
  IoTSiteWisePaginationConfiguration,
  GetAssetPropertyValueHistoryCommandInput,
  GetAssetPropertyValueHistoryCommandOutput,
  NonNullable<GetAssetPropertyValueHistoryCommandOutput["assetPropertyValueHistory"]>[number]
>(IoTSiteWiseClient, GetAssetPropertyValueHistoryCommand, "nextToken", "nextToken", "maxResults", "assetPropertyValueHistory");
