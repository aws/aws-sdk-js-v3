// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { AppMeshClient } from "../AppMeshClient";
import {
  ListVirtualRoutersCommand,
  ListVirtualRoutersCommandInput,
  ListVirtualRoutersCommandOutput,
} from "../commands/ListVirtualRoutersCommand";
import type { AppMeshPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListVirtualRouters: (
  config: AppMeshPaginationConfiguration,
  input: ListVirtualRoutersCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListVirtualRoutersCommandOutput, NonNullable<ListVirtualRoutersCommandOutput["virtualRouters"]>[number]> = createPaginator<
  AppMeshPaginationConfiguration,
  ListVirtualRoutersCommandInput,
  ListVirtualRoutersCommandOutput,
  NonNullable<ListVirtualRoutersCommandOutput["virtualRouters"]>[number]
>(AppMeshClient, ListVirtualRoutersCommand, "nextToken", "nextToken", "limit", "virtualRouters");
