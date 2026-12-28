// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { CodeCatalystClient } from "../CodeCatalystClient";
import {
  ListSourceRepositoryBranchesCommand,
  ListSourceRepositoryBranchesCommandInput,
  ListSourceRepositoryBranchesCommandOutput,
} from "../commands/ListSourceRepositoryBranchesCommand";
import type { CodeCatalystPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListSourceRepositoryBranches: (
  config: CodeCatalystPaginationConfiguration,
  input: ListSourceRepositoryBranchesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListSourceRepositoryBranchesCommandOutput, NonNullable<ListSourceRepositoryBranchesCommandOutput["items"]>[number]> = createPaginator<
  CodeCatalystPaginationConfiguration,
  ListSourceRepositoryBranchesCommandInput,
  ListSourceRepositoryBranchesCommandOutput,
  NonNullable<ListSourceRepositoryBranchesCommandOutput["items"]>[number]
>(CodeCatalystClient, ListSourceRepositoryBranchesCommand, "nextToken", "nextToken", "maxResults", "items");
