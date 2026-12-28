// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListCodeIssuesCommand,
  ListCodeIssuesCommandInput,
  ListCodeIssuesCommandOutput,
} from "../commands/ListCodeIssuesCommand";
import { ContinuumClient } from "../ContinuumClient";
import type { ContinuumPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListCodeIssues: (
  config: ContinuumPaginationConfiguration,
  input: ListCodeIssuesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListCodeIssuesCommandOutput, NonNullable<ListCodeIssuesCommandOutput["items"]>[number]> = createPaginator<
  ContinuumPaginationConfiguration,
  ListCodeIssuesCommandInput,
  ListCodeIssuesCommandOutput,
  NonNullable<ListCodeIssuesCommandOutput["items"]>[number]
>(ContinuumClient, ListCodeIssuesCommand, "nextToken", "nextToken", "maxResults", "items");
