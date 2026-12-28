// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListAssetModelPropertiesCommand,
  ListAssetModelPropertiesCommandInput,
  ListAssetModelPropertiesCommandOutput,
} from "../commands/ListAssetModelPropertiesCommand";
import { IoTSiteWiseClient } from "../IoTSiteWiseClient";
import type { IoTSiteWisePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListAssetModelProperties: (
  config: IoTSiteWisePaginationConfiguration,
  input: ListAssetModelPropertiesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListAssetModelPropertiesCommandOutput, NonNullable<ListAssetModelPropertiesCommandOutput["assetModelPropertySummaries"]>[number]> = createPaginator<
  IoTSiteWisePaginationConfiguration,
  ListAssetModelPropertiesCommandInput,
  ListAssetModelPropertiesCommandOutput,
  NonNullable<ListAssetModelPropertiesCommandOutput["assetModelPropertySummaries"]>[number]
>(IoTSiteWiseClient, ListAssetModelPropertiesCommand, "nextToken", "nextToken", "maxResults", "assetModelPropertySummaries");
