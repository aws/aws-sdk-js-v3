// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListConnectionsCommand,
  ListConnectionsCommandInput,
  ListConnectionsCommandOutput,
} from "../commands/ListConnectionsCommand";
import { InterconnectClient } from "../InterconnectClient";
import type { InterconnectPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListConnections: (
  config: InterconnectPaginationConfiguration,
  input: ListConnectionsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListConnectionsCommandOutput, NonNullable<ListConnectionsCommandOutput["connections"]>[number]> = createPaginator<
  InterconnectPaginationConfiguration,
  ListConnectionsCommandInput,
  ListConnectionsCommandOutput,
  NonNullable<ListConnectionsCommandOutput["connections"]>[number]
>(InterconnectClient, ListConnectionsCommand, "nextToken", "nextToken", "maxResults", "connections");
