// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  GetTransitGatewayConnectPeerAssociationsCommand,
  GetTransitGatewayConnectPeerAssociationsCommandInput,
  GetTransitGatewayConnectPeerAssociationsCommandOutput,
} from "../commands/GetTransitGatewayConnectPeerAssociationsCommand";
import { NetworkManagerClient } from "../NetworkManagerClient";
import type { NetworkManagerPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateGetTransitGatewayConnectPeerAssociations: (
  config: NetworkManagerPaginationConfiguration,
  input: GetTransitGatewayConnectPeerAssociationsCommandInput,
  ...rest: any[]
) => ItemsPaginator<GetTransitGatewayConnectPeerAssociationsCommandOutput, NonNullable<GetTransitGatewayConnectPeerAssociationsCommandOutput["TransitGatewayConnectPeerAssociations"]>[number]> = createPaginator<
  NetworkManagerPaginationConfiguration,
  GetTransitGatewayConnectPeerAssociationsCommandInput,
  GetTransitGatewayConnectPeerAssociationsCommandOutput,
  NonNullable<GetTransitGatewayConnectPeerAssociationsCommandOutput["TransitGatewayConnectPeerAssociations"]>[number]
>(NetworkManagerClient, GetTransitGatewayConnectPeerAssociationsCommand, "NextToken", "NextToken", "MaxResults", "TransitGatewayConnectPeerAssociations");
