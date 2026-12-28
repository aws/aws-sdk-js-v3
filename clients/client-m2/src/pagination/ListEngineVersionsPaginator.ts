// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListEngineVersionsCommand,
  ListEngineVersionsCommandInput,
  ListEngineVersionsCommandOutput,
} from "../commands/ListEngineVersionsCommand";
import { M2Client } from "../M2Client";
import type { M2PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListEngineVersions: (
  config: M2PaginationConfiguration,
  input: ListEngineVersionsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListEngineVersionsCommandOutput, NonNullable<ListEngineVersionsCommandOutput["engineVersions"]>[number]> = createPaginator<
  M2PaginationConfiguration,
  ListEngineVersionsCommandInput,
  ListEngineVersionsCommandOutput,
  NonNullable<ListEngineVersionsCommandOutput["engineVersions"]>[number]
>(M2Client, ListEngineVersionsCommand, "nextToken", "nextToken", "maxResults", "engineVersions");
