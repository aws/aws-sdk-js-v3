// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { AmplifyClient } from "../AmplifyClient";
import {
  ListBranchesCommand,
  ListBranchesCommandInput,
  ListBranchesCommandOutput,
} from "../commands/ListBranchesCommand";
import type { AmplifyPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListBranches: (
  config: AmplifyPaginationConfiguration,
  input: ListBranchesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListBranchesCommandOutput, NonNullable<ListBranchesCommandOutput["branches"]>[number]> = createPaginator<
  AmplifyPaginationConfiguration,
  ListBranchesCommandInput,
  ListBranchesCommandOutput,
  NonNullable<ListBranchesCommandOutput["branches"]>[number]
>(AmplifyClient, ListBranchesCommand, "nextToken", "nextToken", "maxResults", "branches");
