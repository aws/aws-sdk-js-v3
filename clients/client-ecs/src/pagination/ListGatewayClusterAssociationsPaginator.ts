// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListGatewayClusterAssociationsCommand,
  ListGatewayClusterAssociationsCommandInput,
  ListGatewayClusterAssociationsCommandOutput,
} from "../commands/ListGatewayClusterAssociationsCommand";
import { ECSClient } from "../ECSClient";
import type { ECSPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListGatewayClusterAssociations: (
  config: ECSPaginationConfiguration,
  input: ListGatewayClusterAssociationsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListGatewayClusterAssociationsCommandOutput, NonNullable<ListGatewayClusterAssociationsCommandOutput["gatewayClusterAssociations"]>[number]> = createPaginator<
  ECSPaginationConfiguration,
  ListGatewayClusterAssociationsCommandInput,
  ListGatewayClusterAssociationsCommandOutput,
  NonNullable<ListGatewayClusterAssociationsCommandOutput["gatewayClusterAssociations"]>[number]
>(ECSClient, ListGatewayClusterAssociationsCommand, "nextToken", "nextToken", "maxResults", "gatewayClusterAssociations");
