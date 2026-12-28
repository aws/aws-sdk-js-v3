// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  GetTransitGatewayRegistrationsCommand,
  GetTransitGatewayRegistrationsCommandInput,
  GetTransitGatewayRegistrationsCommandOutput,
} from "../commands/GetTransitGatewayRegistrationsCommand";
import { NetworkManagerClient } from "../NetworkManagerClient";
import type { NetworkManagerPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateGetTransitGatewayRegistrations: (
  config: NetworkManagerPaginationConfiguration,
  input: GetTransitGatewayRegistrationsCommandInput,
  ...rest: any[]
) => ItemsPaginator<GetTransitGatewayRegistrationsCommandOutput, NonNullable<GetTransitGatewayRegistrationsCommandOutput["TransitGatewayRegistrations"]>[number]> = createPaginator<
  NetworkManagerPaginationConfiguration,
  GetTransitGatewayRegistrationsCommandInput,
  GetTransitGatewayRegistrationsCommandOutput,
  NonNullable<GetTransitGatewayRegistrationsCommandOutput["TransitGatewayRegistrations"]>[number]
>(NetworkManagerClient, GetTransitGatewayRegistrationsCommand, "NextToken", "NextToken", "MaxResults", "TransitGatewayRegistrations");
