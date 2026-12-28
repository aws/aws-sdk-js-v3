// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  GetConnectionsCommand,
  GetConnectionsCommandInput,
  GetConnectionsCommandOutput,
} from "../commands/GetConnectionsCommand";
import { NetworkManagerClient } from "../NetworkManagerClient";
import type { NetworkManagerPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateGetConnections: (
  config: NetworkManagerPaginationConfiguration,
  input: GetConnectionsCommandInput,
  ...rest: any[]
) => ItemsPaginator<GetConnectionsCommandOutput, NonNullable<GetConnectionsCommandOutput["Connections"]>[number]> = createPaginator<
  NetworkManagerPaginationConfiguration,
  GetConnectionsCommandInput,
  GetConnectionsCommandOutput,
  NonNullable<GetConnectionsCommandOutput["Connections"]>[number]
>(NetworkManagerClient, GetConnectionsCommand, "NextToken", "NextToken", "MaxResults", "Connections");
