// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListCoreNetworkDryRunRoutesCommand,
  ListCoreNetworkDryRunRoutesCommandInput,
  ListCoreNetworkDryRunRoutesCommandOutput,
} from "../commands/ListCoreNetworkDryRunRoutesCommand";
import { NetworkManagerClient } from "../NetworkManagerClient";
import type { NetworkManagerPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListCoreNetworkDryRunRoutes: (
  config: NetworkManagerPaginationConfiguration,
  input: ListCoreNetworkDryRunRoutesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListCoreNetworkDryRunRoutesCommandOutput, NonNullable<ListCoreNetworkDryRunRoutesCommandOutput["NetworkRoutes"]>[number]> = createPaginator<
  NetworkManagerPaginationConfiguration,
  ListCoreNetworkDryRunRoutesCommandInput,
  ListCoreNetworkDryRunRoutesCommandOutput,
  NonNullable<ListCoreNetworkDryRunRoutesCommandOutput["NetworkRoutes"]>[number]
>(NetworkManagerClient, ListCoreNetworkDryRunRoutesCommand, "NextToken", "NextToken", "MaxResults", "NetworkRoutes");
