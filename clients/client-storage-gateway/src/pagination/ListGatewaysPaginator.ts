// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListGatewaysCommand,
  ListGatewaysCommandInput,
  ListGatewaysCommandOutput,
} from "../commands/ListGatewaysCommand";
import { StorageGatewayClient } from "../StorageGatewayClient";
import type { StorageGatewayPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListGateways: (
  config: StorageGatewayPaginationConfiguration,
  input: ListGatewaysCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListGatewaysCommandOutput, NonNullable<ListGatewaysCommandOutput["Gateways"]>[number]> = createPaginator<
  StorageGatewayPaginationConfiguration,
  ListGatewaysCommandInput,
  ListGatewaysCommandOutput,
  NonNullable<ListGatewaysCommandOutput["Gateways"]>[number]
>(StorageGatewayClient, ListGatewaysCommand, "Marker", "Marker", "Limit", "Gateways");
