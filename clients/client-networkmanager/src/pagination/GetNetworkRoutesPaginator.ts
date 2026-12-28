// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  GetNetworkRoutesCommand,
  GetNetworkRoutesCommandInput,
  GetNetworkRoutesCommandOutput,
} from "../commands/GetNetworkRoutesCommand";
import { NetworkManagerClient } from "../NetworkManagerClient";
import type { NetworkManagerPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateGetNetworkRoutes: (
  config: NetworkManagerPaginationConfiguration,
  input: GetNetworkRoutesCommandInput,
  ...rest: any[]
) => ItemsPaginator<GetNetworkRoutesCommandOutput, NonNullable<GetNetworkRoutesCommandOutput["NetworkRoutes"]>[number]> = createPaginator<
  NetworkManagerPaginationConfiguration,
  GetNetworkRoutesCommandInput,
  GetNetworkRoutesCommandOutput,
  NonNullable<GetNetworkRoutesCommandOutput["NetworkRoutes"]>[number]
>(NetworkManagerClient, GetNetworkRoutesCommand, "NextToken", "NextToken", "MaxResults", "NetworkRoutes");
