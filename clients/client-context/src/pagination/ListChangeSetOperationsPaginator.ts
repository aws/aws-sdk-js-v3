// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { Paginator } from "@smithy/types";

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
) => Paginator<ListChangeSetOperationsCommandOutput> = createPaginator<
  ContextPaginationConfiguration,
  ListChangeSetOperationsCommandInput,
  ListChangeSetOperationsCommandOutput
>(ContextClient, ListChangeSetOperationsCommand, "nextToken", "nextToken", "maxResults");
