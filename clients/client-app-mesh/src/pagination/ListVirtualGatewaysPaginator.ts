// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { AppMeshClient } from "../AppMeshClient";
import {
  ListVirtualGatewaysCommand,
  ListVirtualGatewaysCommandInput,
  ListVirtualGatewaysCommandOutput,
} from "../commands/ListVirtualGatewaysCommand";
import type { AppMeshPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListVirtualGateways: (
  config: AppMeshPaginationConfiguration,
  input: ListVirtualGatewaysCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListVirtualGatewaysCommandOutput, NonNullable<ListVirtualGatewaysCommandOutput["virtualGateways"]>[number]> = createPaginator<
  AppMeshPaginationConfiguration,
  ListVirtualGatewaysCommandInput,
  ListVirtualGatewaysCommandOutput,
  NonNullable<ListVirtualGatewaysCommandOutput["virtualGateways"]>[number]
>(AppMeshClient, ListVirtualGatewaysCommand, "nextToken", "nextToken", "limit", "virtualGateways");
