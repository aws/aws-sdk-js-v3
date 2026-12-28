// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListConnectPeersCommand,
  ListConnectPeersCommandInput,
  ListConnectPeersCommandOutput,
} from "../commands/ListConnectPeersCommand";
import { NetworkManagerClient } from "../NetworkManagerClient";
import type { NetworkManagerPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListConnectPeers: (
  config: NetworkManagerPaginationConfiguration,
  input: ListConnectPeersCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListConnectPeersCommandOutput, NonNullable<ListConnectPeersCommandOutput["ConnectPeers"]>[number]> = createPaginator<
  NetworkManagerPaginationConfiguration,
  ListConnectPeersCommandInput,
  ListConnectPeersCommandOutput,
  NonNullable<ListConnectPeersCommandOutput["ConnectPeers"]>[number]
>(NetworkManagerClient, ListConnectPeersCommand, "NextToken", "NextToken", "MaxResults", "ConnectPeers");
