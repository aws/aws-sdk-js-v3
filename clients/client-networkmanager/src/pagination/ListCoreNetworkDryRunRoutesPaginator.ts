// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { Paginator } from "@smithy/types";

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
) => Paginator<ListCoreNetworkDryRunRoutesCommandOutput> = createPaginator<
  NetworkManagerPaginationConfiguration,
  ListCoreNetworkDryRunRoutesCommandInput,
  ListCoreNetworkDryRunRoutesCommandOutput
>(NetworkManagerClient, ListCoreNetworkDryRunRoutesCommand, "NextToken", "NextToken", "MaxResults");
