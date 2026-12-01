// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { Paginator } from "@smithy/types";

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
) => Paginator<ListRepositoriesCommandOutput> = createPaginator<
  AmplifyGen3PaginationConfiguration,
  ListRepositoriesCommandInput,
  ListRepositoriesCommandOutput
>(AmplifyGen3Client, ListRepositoriesCommand, "NextToken", "NextToken", "MaxResults");
