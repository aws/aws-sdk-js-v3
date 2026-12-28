// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { BedrockClient } from "../BedrockClient";
import {
  ListMarketplaceModelEndpointsCommand,
  ListMarketplaceModelEndpointsCommandInput,
  ListMarketplaceModelEndpointsCommandOutput,
} from "../commands/ListMarketplaceModelEndpointsCommand";
import type { BedrockPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListMarketplaceModelEndpoints: (
  config: BedrockPaginationConfiguration,
  input: ListMarketplaceModelEndpointsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListMarketplaceModelEndpointsCommandOutput, NonNullable<ListMarketplaceModelEndpointsCommandOutput["marketplaceModelEndpoints"]>[number]> = createPaginator<
  BedrockPaginationConfiguration,
  ListMarketplaceModelEndpointsCommandInput,
  ListMarketplaceModelEndpointsCommandOutput,
  NonNullable<ListMarketplaceModelEndpointsCommandOutput["marketplaceModelEndpoints"]>[number]
>(BedrockClient, ListMarketplaceModelEndpointsCommand, "nextToken", "nextToken", "maxResults", "marketplaceModelEndpoints");
