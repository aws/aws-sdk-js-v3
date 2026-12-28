// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListNetworkConnectorsCommand,
  ListNetworkConnectorsCommandInput,
  ListNetworkConnectorsCommandOutput,
} from "../commands/ListNetworkConnectorsCommand";
import { LambdaCoreClient } from "../LambdaCoreClient";
import type { LambdaCorePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListNetworkConnectors: (
  config: LambdaCorePaginationConfiguration,
  input: ListNetworkConnectorsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListNetworkConnectorsCommandOutput, NonNullable<ListNetworkConnectorsCommandOutput["NetworkConnectors"]>[number]> = createPaginator<
  LambdaCorePaginationConfiguration,
  ListNetworkConnectorsCommandInput,
  ListNetworkConnectorsCommandOutput,
  NonNullable<ListNetworkConnectorsCommandOutput["NetworkConnectors"]>[number]
>(LambdaCoreClient, ListNetworkConnectorsCommand, "Marker", "NextMarker", "MaxItems", "NetworkConnectors");
