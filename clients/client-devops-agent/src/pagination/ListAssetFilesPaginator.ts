// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListAssetFilesCommand,
  ListAssetFilesCommandInput,
  ListAssetFilesCommandOutput,
} from "../commands/ListAssetFilesCommand";
import { DevOpsAgentClient } from "../DevOpsAgentClient";
import type { DevOpsAgentPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListAssetFiles: (
  config: DevOpsAgentPaginationConfiguration,
  input: ListAssetFilesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListAssetFilesCommandOutput, NonNullable<ListAssetFilesCommandOutput["items"]>[number]> = createPaginator<
  DevOpsAgentPaginationConfiguration,
  ListAssetFilesCommandInput,
  ListAssetFilesCommandOutput,
  NonNullable<ListAssetFilesCommandOutput["items"]>[number]
>(DevOpsAgentClient, ListAssetFilesCommand, "nextToken", "nextToken", "maxResults", "items");
