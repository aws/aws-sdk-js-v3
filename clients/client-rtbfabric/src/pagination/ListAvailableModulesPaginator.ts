// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListAvailableModulesCommand,
  ListAvailableModulesCommandInput,
  ListAvailableModulesCommandOutput,
} from "../commands/ListAvailableModulesCommand";
import { RTBFabricClient } from "../RTBFabricClient";
import type { RTBFabricPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListAvailableModules: (
  config: RTBFabricPaginationConfiguration,
  input: ListAvailableModulesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListAvailableModulesCommandOutput, NonNullable<ListAvailableModulesCommandOutput["modules"]>[number]> = createPaginator<
  RTBFabricPaginationConfiguration,
  ListAvailableModulesCommandInput,
  ListAvailableModulesCommandOutput,
  NonNullable<ListAvailableModulesCommandOutput["modules"]>[number]
>(RTBFabricClient, ListAvailableModulesCommand, "nextToken", "nextToken", "maxResults", "modules");
