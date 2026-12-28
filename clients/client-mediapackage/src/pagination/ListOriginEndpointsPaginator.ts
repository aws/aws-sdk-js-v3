// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListOriginEndpointsCommand,
  ListOriginEndpointsCommandInput,
  ListOriginEndpointsCommandOutput,
} from "../commands/ListOriginEndpointsCommand";
import { MediaPackageClient } from "../MediaPackageClient";
import type { MediaPackagePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListOriginEndpoints: (
  config: MediaPackagePaginationConfiguration,
  input: ListOriginEndpointsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListOriginEndpointsCommandOutput, NonNullable<ListOriginEndpointsCommandOutput["OriginEndpoints"]>[number]> = createPaginator<
  MediaPackagePaginationConfiguration,
  ListOriginEndpointsCommandInput,
  ListOriginEndpointsCommandOutput,
  NonNullable<ListOriginEndpointsCommandOutput["OriginEndpoints"]>[number]
>(MediaPackageClient, ListOriginEndpointsCommand, "NextToken", "NextToken", "MaxResults", "OriginEndpoints");
