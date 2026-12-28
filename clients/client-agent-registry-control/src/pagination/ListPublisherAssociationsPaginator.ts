// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { AgentRegistryControlClient } from "../AgentRegistryControlClient";
import {
  ListPublisherAssociationsCommand,
  ListPublisherAssociationsCommandInput,
  ListPublisherAssociationsCommandOutput,
} from "../commands/ListPublisherAssociationsCommand";
import type { AgentRegistryControlPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListPublisherAssociations: (
  config: AgentRegistryControlPaginationConfiguration,
  input: ListPublisherAssociationsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListPublisherAssociationsCommandOutput, NonNullable<ListPublisherAssociationsCommandOutput["items"]>[number]> = createPaginator<
  AgentRegistryControlPaginationConfiguration,
  ListPublisherAssociationsCommandInput,
  ListPublisherAssociationsCommandOutput,
  NonNullable<ListPublisherAssociationsCommandOutput["items"]>[number]
>(AgentRegistryControlClient, ListPublisherAssociationsCommand, "nextToken", "nextToken", "maxResults", "items");
