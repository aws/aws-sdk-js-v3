// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { AgentRegistryControlClient } from "../AgentRegistryControlClient";
import {
  ListPublishersCommand,
  ListPublishersCommandInput,
  ListPublishersCommandOutput,
} from "../commands/ListPublishersCommand";
import type { AgentRegistryControlPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListPublishers: (
  config: AgentRegistryControlPaginationConfiguration,
  input: ListPublishersCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListPublishersCommandOutput, NonNullable<ListPublishersCommandOutput["items"]>[number]> = createPaginator<
  AgentRegistryControlPaginationConfiguration,
  ListPublishersCommandInput,
  ListPublishersCommandOutput,
  NonNullable<ListPublishersCommandOutput["items"]>[number]
>(AgentRegistryControlClient, ListPublishersCommand, "nextToken", "nextToken", "maxResults", "items");
