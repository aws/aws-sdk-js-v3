// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { ListWorkersCommand, ListWorkersCommandInput, ListWorkersCommandOutput } from "../commands/ListWorkersCommand";
import { DeadlineClient } from "../DeadlineClient";
import type { DeadlinePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListWorkers: (
  config: DeadlinePaginationConfiguration,
  input: ListWorkersCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListWorkersCommandOutput, NonNullable<ListWorkersCommandOutput["workers"]>[number]> = createPaginator<
  DeadlinePaginationConfiguration,
  ListWorkersCommandInput,
  ListWorkersCommandOutput,
  NonNullable<ListWorkersCommandOutput["workers"]>[number]
>(DeadlineClient, ListWorkersCommand, "nextToken", "nextToken", "maxResults", "workers");
