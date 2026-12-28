// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListConnectionsCommand,
  ListConnectionsCommandInput,
  ListConnectionsCommandOutput,
} from "../commands/ListConnectionsCommand";
import { ContextClient } from "../ContextClient";
import type { ContextPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListConnections: (
  config: ContextPaginationConfiguration,
  input: ListConnectionsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListConnectionsCommandOutput, NonNullable<ListConnectionsCommandOutput["items"]>[number]> = createPaginator<
  ContextPaginationConfiguration,
  ListConnectionsCommandInput,
  ListConnectionsCommandOutput,
  NonNullable<ListConnectionsCommandOutput["items"]>[number]
>(ContextClient, ListConnectionsCommand, "nextToken", "nextToken", "maxResults", "items");
