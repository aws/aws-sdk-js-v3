// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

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
) => ItemsPaginator<ListBranchesCommandOutput, NonNullable<ListBranchesCommandOutput["Branches"]>[number]> = createPaginator<
  AmplifyGen3PaginationConfiguration,
  ListBranchesCommandInput,
  ListBranchesCommandOutput,
  NonNullable<ListBranchesCommandOutput["Branches"]>[number]
>(AmplifyGen3Client, ListBranchesCommand, "NextToken", "NextToken", "MaxResults", "Branches");
