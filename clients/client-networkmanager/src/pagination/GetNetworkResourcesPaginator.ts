// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  GetNetworkResourcesCommand,
  GetNetworkResourcesCommandInput,
  GetNetworkResourcesCommandOutput,
} from "../commands/GetNetworkResourcesCommand";
import { NetworkManagerClient } from "../NetworkManagerClient";
import type { NetworkManagerPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateGetNetworkResources: (
  config: NetworkManagerPaginationConfiguration,
  input: GetNetworkResourcesCommandInput,
  ...rest: any[]
) => ItemsPaginator<GetNetworkResourcesCommandOutput, NonNullable<GetNetworkResourcesCommandOutput["NetworkResources"]>[number]> = createPaginator<
  NetworkManagerPaginationConfiguration,
  GetNetworkResourcesCommandInput,
  GetNetworkResourcesCommandOutput,
  NonNullable<GetNetworkResourcesCommandOutput["NetworkResources"]>[number]
>(NetworkManagerClient, GetNetworkResourcesCommand, "NextToken", "NextToken", "MaxResults", "NetworkResources");
