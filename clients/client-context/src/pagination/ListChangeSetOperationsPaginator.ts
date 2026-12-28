// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListChangeSetOperationsCommand,
  ListChangeSetOperationsCommandInput,
  ListChangeSetOperationsCommandOutput,
} from "../commands/ListChangeSetOperationsCommand";
import { ContextClient } from "../ContextClient";
import type { ContextPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListChangeSetOperations: (
  config: ContextPaginationConfiguration,
  input: ListChangeSetOperationsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListChangeSetOperationsCommandOutput, NonNullable<ListChangeSetOperationsCommandOutput["items"]>[number]> = createPaginator<
  ContextPaginationConfiguration,
  ListChangeSetOperationsCommandInput,
  ListChangeSetOperationsCommandOutput,
  NonNullable<ListChangeSetOperationsCommandOutput["items"]>[number]
>(ContextClient, ListChangeSetOperationsCommand, "nextToken", "nextToken", "maxResults", "items");
