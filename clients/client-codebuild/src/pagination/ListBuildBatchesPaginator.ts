// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { CodeBuildClient } from "../CodeBuildClient";
import {
  ListBuildBatchesCommand,
  ListBuildBatchesCommandInput,
  ListBuildBatchesCommandOutput,
} from "../commands/ListBuildBatchesCommand";
import type { CodeBuildPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListBuildBatches: (
  config: CodeBuildPaginationConfiguration,
  input: ListBuildBatchesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListBuildBatchesCommandOutput, NonNullable<ListBuildBatchesCommandOutput["ids"]>[number]> = createPaginator<
  CodeBuildPaginationConfiguration,
  ListBuildBatchesCommandInput,
  ListBuildBatchesCommandOutput,
  NonNullable<ListBuildBatchesCommandOutput["ids"]>[number]
>(CodeBuildClient, ListBuildBatchesCommand, "nextToken", "nextToken", "maxResults", "ids");
