// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { Paginator } from "@smithy/types";

import { AmplifyGen3Client } from "../AmplifyGen3Client";
import {
  ListBranchesCommand,
  ListBranchesCommandInput,
  ListBranchesCommandOutput,
} from "../commands/ListBranchesCommand";
import type { AmplifyGen3PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListBranches: (
  config: AmplifyGen3PaginationConfiguration,
  input: ListBranchesCommandInput,
  ...rest: any[]
) => Paginator<ListBranchesCommandOutput> = createPaginator<
  AmplifyGen3PaginationConfiguration,
  ListBranchesCommandInput,
  ListBranchesCommandOutput
>(AmplifyGen3Client, ListBranchesCommand, "NextToken", "NextToken", "MaxResults");
