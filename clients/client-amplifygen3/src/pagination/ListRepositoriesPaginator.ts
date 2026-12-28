// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { AmplifyGen3Client } from "../AmplifyGen3Client";
import {
  ListRepositoriesCommand,
  ListRepositoriesCommandInput,
  ListRepositoriesCommandOutput,
} from "../commands/ListRepositoriesCommand";
import type { AmplifyGen3PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListRepositories: (
  config: AmplifyGen3PaginationConfiguration,
  input: ListRepositoriesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListRepositoriesCommandOutput, NonNullable<ListRepositoriesCommandOutput["Repositories"]>[number]> = createPaginator<
  AmplifyGen3PaginationConfiguration,
  ListRepositoriesCommandInput,
  ListRepositoriesCommandOutput,
  NonNullable<ListRepositoriesCommandOutput["Repositories"]>[number]
>(AmplifyGen3Client, ListRepositoriesCommand, "NextToken", "NextToken", "MaxResults", "Repositories");
