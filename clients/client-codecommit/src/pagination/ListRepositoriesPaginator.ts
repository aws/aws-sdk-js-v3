// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { CodeCommitClient } from "../CodeCommitClient";
import {
  ListRepositoriesCommand,
  ListRepositoriesCommandInput,
  ListRepositoriesCommandOutput,
} from "../commands/ListRepositoriesCommand";
import type { CodeCommitPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListRepositories: (
  config: CodeCommitPaginationConfiguration,
  input: ListRepositoriesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListRepositoriesCommandOutput, NonNullable<ListRepositoriesCommandOutput["repositories"]>[number]> = createPaginator<
  CodeCommitPaginationConfiguration,
  ListRepositoriesCommandInput,
  ListRepositoriesCommandOutput,
  NonNullable<ListRepositoriesCommandOutput["repositories"]>[number]
>(CodeCommitClient, ListRepositoriesCommand, "nextToken", "nextToken", "", "repositories");
