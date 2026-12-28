// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { AppMeshClient } from "../AppMeshClient";
import {
  ListVirtualNodesCommand,
  ListVirtualNodesCommandInput,
  ListVirtualNodesCommandOutput,
} from "../commands/ListVirtualNodesCommand";
import type { AppMeshPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListVirtualNodes: (
  config: AppMeshPaginationConfiguration,
  input: ListVirtualNodesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListVirtualNodesCommandOutput, NonNullable<ListVirtualNodesCommandOutput["virtualNodes"]>[number]> = createPaginator<
  AppMeshPaginationConfiguration,
  ListVirtualNodesCommandInput,
  ListVirtualNodesCommandOutput,
  NonNullable<ListVirtualNodesCommandOutput["virtualNodes"]>[number]
>(AppMeshClient, ListVirtualNodesCommand, "nextToken", "nextToken", "limit", "virtualNodes");
