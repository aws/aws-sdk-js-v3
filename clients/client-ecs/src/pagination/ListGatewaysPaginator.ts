// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListGatewaysCommand,
  ListGatewaysCommandInput,
  ListGatewaysCommandOutput,
} from "../commands/ListGatewaysCommand";
import { ECSClient } from "../ECSClient";
import type { ECSPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListGateways: (
  config: ECSPaginationConfiguration,
  input: ListGatewaysCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListGatewaysCommandOutput, NonNullable<ListGatewaysCommandOutput["gateways"]>[number]> = createPaginator<
  ECSPaginationConfiguration,
  ListGatewaysCommandInput,
  ListGatewaysCommandOutput,
  NonNullable<ListGatewaysCommandOutput["gateways"]>[number]
>(ECSClient, ListGatewaysCommand, "nextToken", "nextToken", "maxResults", "gateways");
