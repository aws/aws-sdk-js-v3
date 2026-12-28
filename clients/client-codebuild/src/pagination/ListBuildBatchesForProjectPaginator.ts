// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { CodeBuildClient } from "../CodeBuildClient";
import {
  ListBuildBatchesForProjectCommand,
  ListBuildBatchesForProjectCommandInput,
  ListBuildBatchesForProjectCommandOutput,
} from "../commands/ListBuildBatchesForProjectCommand";
import type { CodeBuildPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListBuildBatchesForProject: (
  config: CodeBuildPaginationConfiguration,
  input: ListBuildBatchesForProjectCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListBuildBatchesForProjectCommandOutput, NonNullable<ListBuildBatchesForProjectCommandOutput["ids"]>[number]> = createPaginator<
  CodeBuildPaginationConfiguration,
  ListBuildBatchesForProjectCommandInput,
  ListBuildBatchesForProjectCommandOutput,
  NonNullable<ListBuildBatchesForProjectCommandOutput["ids"]>[number]
>(CodeBuildClient, ListBuildBatchesForProjectCommand, "nextToken", "nextToken", "maxResults", "ids");
