// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { AppMeshClient } from "../AppMeshClient";
import { ListMeshesCommand, ListMeshesCommandInput, ListMeshesCommandOutput } from "../commands/ListMeshesCommand";
import type { AppMeshPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListMeshes: (
  config: AppMeshPaginationConfiguration,
  input: ListMeshesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListMeshesCommandOutput, NonNullable<ListMeshesCommandOutput["meshes"]>[number]> = createPaginator<
  AppMeshPaginationConfiguration,
  ListMeshesCommandInput,
  ListMeshesCommandOutput,
  NonNullable<ListMeshesCommandOutput["meshes"]>[number]
>(AppMeshClient, ListMeshesCommand, "nextToken", "nextToken", "limit", "meshes");
