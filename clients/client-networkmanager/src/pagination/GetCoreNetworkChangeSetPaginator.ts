// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  GetCoreNetworkChangeSetCommand,
  GetCoreNetworkChangeSetCommandInput,
  GetCoreNetworkChangeSetCommandOutput,
} from "../commands/GetCoreNetworkChangeSetCommand";
import { NetworkManagerClient } from "../NetworkManagerClient";
import type { NetworkManagerPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateGetCoreNetworkChangeSet: (
  config: NetworkManagerPaginationConfiguration,
  input: GetCoreNetworkChangeSetCommandInput,
  ...rest: any[]
) => ItemsPaginator<GetCoreNetworkChangeSetCommandOutput, NonNullable<GetCoreNetworkChangeSetCommandOutput["CoreNetworkChanges"]>[number]> = createPaginator<
  NetworkManagerPaginationConfiguration,
  GetCoreNetworkChangeSetCommandInput,
  GetCoreNetworkChangeSetCommandOutput,
  NonNullable<GetCoreNetworkChangeSetCommandOutput["CoreNetworkChanges"]>[number]
>(NetworkManagerClient, GetCoreNetworkChangeSetCommand, "NextToken", "NextToken", "MaxResults", "CoreNetworkChanges");
