// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { Paginator } from "@smithy/types";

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
) => Paginator<ListGitBranchesCommandOutput> = createPaginator<
  AmplifyGen3PaginationConfiguration,
  ListGitBranchesCommandInput,
  ListGitBranchesCommandOutput
>(AmplifyGen3Client, ListGitBranchesCommand, "NextToken", "NextToken", "MaxResults");
