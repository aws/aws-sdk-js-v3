// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { Paginator } from "@smithy/types";

import { AssuranceClient } from "../AssuranceClient";
import {
  ListEnabledFrameworksCommand,
  ListEnabledFrameworksCommandInput,
  ListEnabledFrameworksCommandOutput,
} from "../commands/ListEnabledFrameworksCommand";
import type { AssurancePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListEnabledFrameworks: (
  config: AssurancePaginationConfiguration,
  input: ListEnabledFrameworksCommandInput,
  ...rest: any[]
) => Paginator<ListEnabledFrameworksCommandOutput> = createPaginator<
  AssurancePaginationConfiguration,
  ListEnabledFrameworksCommandInput,
  ListEnabledFrameworksCommandOutput
>(AssuranceClient, ListEnabledFrameworksCommand, "nextToken", "nextToken", "maxResults");
