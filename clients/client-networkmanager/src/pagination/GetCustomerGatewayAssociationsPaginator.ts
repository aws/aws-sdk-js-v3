// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  GetCustomerGatewayAssociationsCommand,
  GetCustomerGatewayAssociationsCommandInput,
  GetCustomerGatewayAssociationsCommandOutput,
} from "../commands/GetCustomerGatewayAssociationsCommand";
import { NetworkManagerClient } from "../NetworkManagerClient";
import type { NetworkManagerPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateGetCustomerGatewayAssociations: (
  config: NetworkManagerPaginationConfiguration,
  input: GetCustomerGatewayAssociationsCommandInput,
  ...rest: any[]
) => ItemsPaginator<GetCustomerGatewayAssociationsCommandOutput, NonNullable<GetCustomerGatewayAssociationsCommandOutput["CustomerGatewayAssociations"]>[number]> = createPaginator<
  NetworkManagerPaginationConfiguration,
  GetCustomerGatewayAssociationsCommandInput,
  GetCustomerGatewayAssociationsCommandOutput,
  NonNullable<GetCustomerGatewayAssociationsCommandOutput["CustomerGatewayAssociations"]>[number]
>(NetworkManagerClient, GetCustomerGatewayAssociationsCommand, "NextToken", "NextToken", "MaxResults", "CustomerGatewayAssociations");
