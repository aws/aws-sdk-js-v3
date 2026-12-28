// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { BackupGatewayClient } from "../BackupGatewayClient";
import {
  ListGatewaysCommand,
  ListGatewaysCommandInput,
  ListGatewaysCommandOutput,
} from "../commands/ListGatewaysCommand";
import type { BackupGatewayPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListGateways: (
  config: BackupGatewayPaginationConfiguration,
  input: ListGatewaysCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListGatewaysCommandOutput, NonNullable<ListGatewaysCommandOutput["Gateways"]>[number]> = createPaginator<
  BackupGatewayPaginationConfiguration,
  ListGatewaysCommandInput,
  ListGatewaysCommandOutput,
  NonNullable<ListGatewaysCommandOutput["Gateways"]>[number]
>(BackupGatewayClient, ListGatewaysCommand, "NextToken", "NextToken", "MaxResults", "Gateways");
