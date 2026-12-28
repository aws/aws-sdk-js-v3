// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListPrivateConnectionsCommand,
  ListPrivateConnectionsCommandInput,
  ListPrivateConnectionsCommandOutput,
} from "../commands/ListPrivateConnectionsCommand";
import { SecurityAgentClient } from "../SecurityAgentClient";
import type { SecurityAgentPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListPrivateConnections: (
  config: SecurityAgentPaginationConfiguration,
  input: ListPrivateConnectionsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListPrivateConnectionsCommandOutput, NonNullable<ListPrivateConnectionsCommandOutput["privateConnections"]>[number]> = createPaginator<
  SecurityAgentPaginationConfiguration,
  ListPrivateConnectionsCommandInput,
  ListPrivateConnectionsCommandOutput,
  NonNullable<ListPrivateConnectionsCommandOutput["privateConnections"]>[number]
>(SecurityAgentClient, ListPrivateConnectionsCommand, "nextToken", "nextToken", "maxResults", "privateConnections");
