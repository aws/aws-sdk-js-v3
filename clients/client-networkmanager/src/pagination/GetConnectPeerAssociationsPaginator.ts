// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  GetConnectPeerAssociationsCommand,
  GetConnectPeerAssociationsCommandInput,
  GetConnectPeerAssociationsCommandOutput,
} from "../commands/GetConnectPeerAssociationsCommand";
import { NetworkManagerClient } from "../NetworkManagerClient";
import type { NetworkManagerPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateGetConnectPeerAssociations: (
  config: NetworkManagerPaginationConfiguration,
  input: GetConnectPeerAssociationsCommandInput,
  ...rest: any[]
) => ItemsPaginator<GetConnectPeerAssociationsCommandOutput, NonNullable<GetConnectPeerAssociationsCommandOutput["ConnectPeerAssociations"]>[number]> = createPaginator<
  NetworkManagerPaginationConfiguration,
  GetConnectPeerAssociationsCommandInput,
  GetConnectPeerAssociationsCommandOutput,
  NonNullable<GetConnectPeerAssociationsCommandOutput["ConnectPeerAssociations"]>[number]
>(NetworkManagerClient, GetConnectPeerAssociationsCommand, "NextToken", "NextToken", "MaxResults", "ConnectPeerAssociations");
