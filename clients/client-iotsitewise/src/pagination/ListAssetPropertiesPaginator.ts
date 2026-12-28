// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListAssetPropertiesCommand,
  ListAssetPropertiesCommandInput,
  ListAssetPropertiesCommandOutput,
} from "../commands/ListAssetPropertiesCommand";
import { IoTSiteWiseClient } from "../IoTSiteWiseClient";
import type { IoTSiteWisePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListAssetProperties: (
  config: IoTSiteWisePaginationConfiguration,
  input: ListAssetPropertiesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListAssetPropertiesCommandOutput, NonNullable<ListAssetPropertiesCommandOutput["assetPropertySummaries"]>[number]> = createPaginator<
  IoTSiteWisePaginationConfiguration,
  ListAssetPropertiesCommandInput,
  ListAssetPropertiesCommandOutput,
  NonNullable<ListAssetPropertiesCommandOutput["assetPropertySummaries"]>[number]
>(IoTSiteWiseClient, ListAssetPropertiesCommand, "nextToken", "nextToken", "maxResults", "assetPropertySummaries");
