// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { CodeartifactClient } from "../CodeartifactClient";
import {
  ListRepositoriesCommand,
  ListRepositoriesCommandInput,
  ListRepositoriesCommandOutput,
} from "../commands/ListRepositoriesCommand";
import type { CodeartifactPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListRepositories: (
  config: CodeartifactPaginationConfiguration,
  input: ListRepositoriesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListRepositoriesCommandOutput, NonNullable<ListRepositoriesCommandOutput["repositories"]>[number]> = createPaginator<
  CodeartifactPaginationConfiguration,
  ListRepositoriesCommandInput,
  ListRepositoriesCommandOutput,
  NonNullable<ListRepositoriesCommandOutput["repositories"]>[number]
>(CodeartifactClient, ListRepositoriesCommand, "nextToken", "nextToken", "maxResults", "repositories");
