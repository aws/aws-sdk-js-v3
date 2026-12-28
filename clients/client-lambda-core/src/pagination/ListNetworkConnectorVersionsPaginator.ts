// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListNetworkConnectorVersionsCommand,
  ListNetworkConnectorVersionsCommandInput,
  ListNetworkConnectorVersionsCommandOutput,
} from "../commands/ListNetworkConnectorVersionsCommand";
import { LambdaCoreClient } from "../LambdaCoreClient";
import type { LambdaCorePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListNetworkConnectorVersions: (
  config: LambdaCorePaginationConfiguration,
  input: ListNetworkConnectorVersionsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListNetworkConnectorVersionsCommandOutput, NonNullable<ListNetworkConnectorVersionsCommandOutput["NetworkConnectorVersions"]>[number]> = createPaginator<
  LambdaCorePaginationConfiguration,
  ListNetworkConnectorVersionsCommandInput,
  ListNetworkConnectorVersionsCommandOutput,
  NonNullable<ListNetworkConnectorVersionsCommandOutput["NetworkConnectorVersions"]>[number]
>(LambdaCoreClient, ListNetworkConnectorVersionsCommand, "Marker", "NextMarker", "MaxItems", "NetworkConnectorVersions");
