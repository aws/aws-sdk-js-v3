// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListMultiRegionEndpointsCommand,
  ListMultiRegionEndpointsCommandInput,
  ListMultiRegionEndpointsCommandOutput,
} from "../commands/ListMultiRegionEndpointsCommand";
import { SESv2Client } from "../SESv2Client";
import type { SESv2PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListMultiRegionEndpoints: (
  config: SESv2PaginationConfiguration,
  input: ListMultiRegionEndpointsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListMultiRegionEndpointsCommandOutput, NonNullable<ListMultiRegionEndpointsCommandOutput["MultiRegionEndpoints"]>[number]> = createPaginator<
  SESv2PaginationConfiguration,
  ListMultiRegionEndpointsCommandInput,
  ListMultiRegionEndpointsCommandOutput,
  NonNullable<ListMultiRegionEndpointsCommandOutput["MultiRegionEndpoints"]>[number]
>(SESv2Client, ListMultiRegionEndpointsCommand, "NextToken", "NextToken", "PageSize", "MultiRegionEndpoints");
