// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { ListAssetsCommand, ListAssetsCommandInput, ListAssetsCommandOutput } from "../commands/ListAssetsCommand";
import { IoTSiteWiseClient } from "../IoTSiteWiseClient";
import type { IoTSiteWisePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListAssets: (
  config: IoTSiteWisePaginationConfiguration,
  input: ListAssetsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListAssetsCommandOutput, NonNullable<ListAssetsCommandOutput["assetSummaries"]>[number]> = createPaginator<
  IoTSiteWisePaginationConfiguration,
  ListAssetsCommandInput,
  ListAssetsCommandOutput,
  NonNullable<ListAssetsCommandOutput["assetSummaries"]>[number]
>(IoTSiteWiseClient, ListAssetsCommand, "nextToken", "nextToken", "maxResults", "assetSummaries");
