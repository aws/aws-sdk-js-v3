// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { CodeCommitClient } from "../CodeCommitClient";
import {
  ListBranchesCommand,
  ListBranchesCommandInput,
  ListBranchesCommandOutput,
} from "../commands/ListBranchesCommand";
import type { CodeCommitPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListBranches: (
  config: CodeCommitPaginationConfiguration,
  input: ListBranchesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListBranchesCommandOutput, NonNullable<ListBranchesCommandOutput["branches"]>[number]> = createPaginator<
  CodeCommitPaginationConfiguration,
  ListBranchesCommandInput,
  ListBranchesCommandOutput,
  NonNullable<ListBranchesCommandOutput["branches"]>[number]
>(CodeCommitClient, ListBranchesCommand, "nextToken", "nextToken", "", "branches");
