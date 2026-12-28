// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListResourceGatewaysCommand,
  ListResourceGatewaysCommandInput,
  ListResourceGatewaysCommandOutput,
} from "../commands/ListResourceGatewaysCommand";
import { VPCLatticeClient } from "../VPCLatticeClient";
import type { VPCLatticePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListResourceGateways: (
  config: VPCLatticePaginationConfiguration,
  input: ListResourceGatewaysCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListResourceGatewaysCommandOutput, NonNullable<ListResourceGatewaysCommandOutput["items"]>[number]> = createPaginator<
  VPCLatticePaginationConfiguration,
  ListResourceGatewaysCommandInput,
  ListResourceGatewaysCommandOutput,
  NonNullable<ListResourceGatewaysCommandOutput["items"]>[number]
>(VPCLatticeClient, ListResourceGatewaysCommand, "nextToken", "nextToken", "maxResults", "items");
