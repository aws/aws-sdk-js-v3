// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListAssetVersionsCommand,
  ListAssetVersionsCommandInput,
  ListAssetVersionsCommandOutput,
} from "../commands/ListAssetVersionsCommand";
import { DevOpsAgentClient } from "../DevOpsAgentClient";
import type { DevOpsAgentPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListAssetVersions: (
  config: DevOpsAgentPaginationConfiguration,
  input: ListAssetVersionsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListAssetVersionsCommandOutput, NonNullable<ListAssetVersionsCommandOutput["items"]>[number]> = createPaginator<
  DevOpsAgentPaginationConfiguration,
  ListAssetVersionsCommandInput,
  ListAssetVersionsCommandOutput,
  NonNullable<ListAssetVersionsCommandOutput["items"]>[number]
>(DevOpsAgentClient, ListAssetVersionsCommand, "nextToken", "nextToken", "maxResults", "items");
