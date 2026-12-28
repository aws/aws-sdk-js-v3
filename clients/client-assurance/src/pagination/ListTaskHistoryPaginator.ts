// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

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
) => ItemsPaginator<ListTaskHistoryCommandOutput, NonNullable<ListTaskHistoryCommandOutput["history"]>[number]> = createPaginator<
  AssurancePaginationConfiguration,
  ListTaskHistoryCommandInput,
  ListTaskHistoryCommandOutput,
  NonNullable<ListTaskHistoryCommandOutput["history"]>[number]
>(AssuranceClient, ListTaskHistoryCommand, "nextToken", "nextToken", "maxResults", "history");
