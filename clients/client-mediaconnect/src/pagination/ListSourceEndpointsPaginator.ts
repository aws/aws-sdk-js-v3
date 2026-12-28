// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListSourceEndpointsCommand,
  ListSourceEndpointsCommandInput,
  ListSourceEndpointsCommandOutput,
} from "../commands/ListSourceEndpointsCommand";
import { MediaConnectClient } from "../MediaConnectClient";
import type { MediaConnectPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListSourceEndpoints: (
  config: MediaConnectPaginationConfiguration,
  input: ListSourceEndpointsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListSourceEndpointsCommandOutput, NonNullable<ListSourceEndpointsCommandOutput["SourceEndpoints"]>[number]> = createPaginator<
  MediaConnectPaginationConfiguration,
  ListSourceEndpointsCommandInput,
  ListSourceEndpointsCommandOutput,
  NonNullable<ListSourceEndpointsCommandOutput["SourceEndpoints"]>[number]
>(MediaConnectClient, ListSourceEndpointsCommand, "NextToken", "NextToken", "MaxResults", "SourceEndpoints");
