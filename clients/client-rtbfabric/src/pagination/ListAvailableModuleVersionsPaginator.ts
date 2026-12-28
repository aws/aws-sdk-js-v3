// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListAvailableModuleVersionsCommand,
  ListAvailableModuleVersionsCommandInput,
  ListAvailableModuleVersionsCommandOutput,
} from "../commands/ListAvailableModuleVersionsCommand";
import { RTBFabricClient } from "../RTBFabricClient";
import type { RTBFabricPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListAvailableModuleVersions: (
  config: RTBFabricPaginationConfiguration,
  input: ListAvailableModuleVersionsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListAvailableModuleVersionsCommandOutput, NonNullable<ListAvailableModuleVersionsCommandOutput["versions"]>[number]> = createPaginator<
  RTBFabricPaginationConfiguration,
  ListAvailableModuleVersionsCommandInput,
  ListAvailableModuleVersionsCommandOutput,
  NonNullable<ListAvailableModuleVersionsCommandOutput["versions"]>[number]
>(RTBFabricClient, ListAvailableModuleVersionsCommand, "nextToken", "nextToken", "maxResults", "versions");
