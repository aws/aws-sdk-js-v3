// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { AmplifyGen3Client } from "../AmplifyGen3Client";
import {
  ListGitBranchesCommand,
  ListGitBranchesCommandInput,
  ListGitBranchesCommandOutput,
} from "../commands/ListGitBranchesCommand";
import type { AmplifyGen3PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListGitBranches: (
  config: AmplifyGen3PaginationConfiguration,
  input: ListGitBranchesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListGitBranchesCommandOutput, NonNullable<ListGitBranchesCommandOutput["Branches"]>[number]> = createPaginator<
  AmplifyGen3PaginationConfiguration,
  ListGitBranchesCommandInput,
  ListGitBranchesCommandOutput,
  NonNullable<ListGitBranchesCommandOutput["Branches"]>[number]
>(AmplifyGen3Client, ListGitBranchesCommand, "NextToken", "NextToken", "MaxResults", "Branches");
