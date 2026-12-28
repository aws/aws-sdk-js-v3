// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { APIPortalClient } from "../APIPortalClient";
import {
  ListDiscoveryStatusesCommand,
  ListDiscoveryStatusesCommandInput,
  ListDiscoveryStatusesCommandOutput,
} from "../commands/ListDiscoveryStatusesCommand";
import type { APIPortalPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListDiscoveryStatuses: (
  config: APIPortalPaginationConfiguration,
  input: ListDiscoveryStatusesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListDiscoveryStatusesCommandOutput, NonNullable<ListDiscoveryStatusesCommandOutput["items"]>[number]> = createPaginator<
  APIPortalPaginationConfiguration,
  ListDiscoveryStatusesCommandInput,
  ListDiscoveryStatusesCommandOutput,
  NonNullable<ListDiscoveryStatusesCommandOutput["items"]>[number]
>(APIPortalClient, ListDiscoveryStatusesCommand, "nextToken", "nextToken", "maxResults", "items");
