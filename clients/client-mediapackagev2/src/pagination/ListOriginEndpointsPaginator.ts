// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListOriginEndpointsCommand,
  ListOriginEndpointsCommandInput,
  ListOriginEndpointsCommandOutput,
} from "../commands/ListOriginEndpointsCommand";
import { MediaPackageV2Client } from "../MediaPackageV2Client";
import type { MediaPackageV2PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListOriginEndpoints: (
  config: MediaPackageV2PaginationConfiguration,
  input: ListOriginEndpointsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListOriginEndpointsCommandOutput, NonNullable<ListOriginEndpointsCommandOutput["Items"]>[number]> = createPaginator<
  MediaPackageV2PaginationConfiguration,
  ListOriginEndpointsCommandInput,
  ListOriginEndpointsCommandOutput,
  NonNullable<ListOriginEndpointsCommandOutput["Items"]>[number]
>(MediaPackageV2Client, ListOriginEndpointsCommand, "NextToken", "NextToken", "MaxResults", "Items");
