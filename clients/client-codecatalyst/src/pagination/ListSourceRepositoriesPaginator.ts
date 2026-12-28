// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { CodeCatalystClient } from "../CodeCatalystClient";
import {
  ListSourceRepositoriesCommand,
  ListSourceRepositoriesCommandInput,
  ListSourceRepositoriesCommandOutput,
} from "../commands/ListSourceRepositoriesCommand";
import type { CodeCatalystPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListSourceRepositories: (
  config: CodeCatalystPaginationConfiguration,
  input: ListSourceRepositoriesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListSourceRepositoriesCommandOutput, NonNullable<ListSourceRepositoriesCommandOutput["items"]>[number]> = createPaginator<
  CodeCatalystPaginationConfiguration,
  ListSourceRepositoriesCommandInput,
  ListSourceRepositoriesCommandOutput,
  NonNullable<ListSourceRepositoriesCommandOutput["items"]>[number]
>(CodeCatalystClient, ListSourceRepositoriesCommand, "nextToken", "nextToken", "maxResults", "items");
