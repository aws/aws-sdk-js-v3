// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { Paginator } from "@smithy/types";

import { AssuranceClient } from "../AssuranceClient";
import {
  ListTaskHistoryCommand,
  ListTaskHistoryCommandInput,
  ListTaskHistoryCommandOutput,
} from "../commands/ListTaskHistoryCommand";
import type { AssurancePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListTaskHistory: (
  config: AssurancePaginationConfiguration,
  input: ListTaskHistoryCommandInput,
  ...rest: any[]
) => Paginator<ListTaskHistoryCommandOutput> = createPaginator<
  AssurancePaginationConfiguration,
  ListTaskHistoryCommandInput,
  ListTaskHistoryCommandOutput
>(AssuranceClient, ListTaskHistoryCommand, "nextToken", "nextToken", "maxResults");
