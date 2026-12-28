// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { AppMeshClient } from "../AppMeshClient";
import { ListRoutesCommand, ListRoutesCommandInput, ListRoutesCommandOutput } from "../commands/ListRoutesCommand";
import type { AppMeshPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListRoutes: (
  config: AppMeshPaginationConfiguration,
  input: ListRoutesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListRoutesCommandOutput, NonNullable<ListRoutesCommandOutput["routes"]>[number]> = createPaginator<
  AppMeshPaginationConfiguration,
  ListRoutesCommandInput,
  ListRoutesCommandOutput,
  NonNullable<ListRoutesCommandOutput["routes"]>[number]
>(AppMeshClient, ListRoutesCommand, "nextToken", "nextToken", "limit", "routes");
