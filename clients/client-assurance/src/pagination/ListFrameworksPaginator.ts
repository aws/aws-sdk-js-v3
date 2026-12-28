// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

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
) => ItemsPaginator<ListFrameworksCommandOutput, NonNullable<ListFrameworksCommandOutput["frameworks"]>[number]> = createPaginator<
  AssurancePaginationConfiguration,
  ListFrameworksCommandInput,
  ListFrameworksCommandOutput,
  NonNullable<ListFrameworksCommandOutput["frameworks"]>[number]
>(AssuranceClient, ListFrameworksCommand, "nextToken", "nextToken", "maxResults", "frameworks");
