// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListAssociatedAssetsCommand,
  ListAssociatedAssetsCommandInput,
  ListAssociatedAssetsCommandOutput,
} from "../commands/ListAssociatedAssetsCommand";
import { IoTSiteWiseClient } from "../IoTSiteWiseClient";
import type { IoTSiteWisePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListAssociatedAssets: (
  config: IoTSiteWisePaginationConfiguration,
  input: ListAssociatedAssetsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListAssociatedAssetsCommandOutput, NonNullable<ListAssociatedAssetsCommandOutput["assetSummaries"]>[number]> = createPaginator<
  IoTSiteWisePaginationConfiguration,
  ListAssociatedAssetsCommandInput,
  ListAssociatedAssetsCommandOutput,
  NonNullable<ListAssociatedAssetsCommandOutput["assetSummaries"]>[number]
>(IoTSiteWiseClient, ListAssociatedAssetsCommand, "nextToken", "nextToken", "maxResults", "assetSummaries");
