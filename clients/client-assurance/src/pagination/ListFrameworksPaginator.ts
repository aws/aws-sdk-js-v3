// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { Paginator } from "@smithy/types";

import { AssuranceClient } from "../AssuranceClient";
import {
  ListFrameworksCommand,
  ListFrameworksCommandInput,
  ListFrameworksCommandOutput,
} from "../commands/ListFrameworksCommand";
import type { AssurancePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListFrameworks: (
  config: AssurancePaginationConfiguration,
  input: ListFrameworksCommandInput,
  ...rest: any[]
) => Paginator<ListFrameworksCommandOutput> = createPaginator<
  AssurancePaginationConfiguration,
  ListFrameworksCommandInput,
  ListFrameworksCommandOutput
>(AssuranceClient, ListFrameworksCommand, "nextToken", "nextToken", "maxResults");
