// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  GetAssetPropertyAggregatesCommand,
  GetAssetPropertyAggregatesCommandInput,
  GetAssetPropertyAggregatesCommandOutput,
} from "../commands/GetAssetPropertyAggregatesCommand";
import { IoTSiteWiseClient } from "../IoTSiteWiseClient";
import type { IoTSiteWisePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateGetAssetPropertyAggregates: (
  config: IoTSiteWisePaginationConfiguration,
  input: GetAssetPropertyAggregatesCommandInput,
  ...rest: any[]
) => ItemsPaginator<GetAssetPropertyAggregatesCommandOutput, NonNullable<GetAssetPropertyAggregatesCommandOutput["aggregatedValues"]>[number]> = createPaginator<
  IoTSiteWisePaginationConfiguration,
  GetAssetPropertyAggregatesCommandInput,
  GetAssetPropertyAggregatesCommandOutput,
  NonNullable<GetAssetPropertyAggregatesCommandOutput["aggregatedValues"]>[number]
>(IoTSiteWiseClient, GetAssetPropertyAggregatesCommand, "nextToken", "nextToken", "maxResults", "aggregatedValues");
