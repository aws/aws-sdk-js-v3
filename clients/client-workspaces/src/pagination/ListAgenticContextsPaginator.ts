// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListAgenticContextsCommand,
  ListAgenticContextsCommandInput,
  ListAgenticContextsCommandOutput,
} from "../commands/ListAgenticContextsCommand";
import { WorkSpacesClient } from "../WorkSpacesClient";
import type { WorkSpacesPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListAgenticContexts: (
  config: WorkSpacesPaginationConfiguration,
  input: ListAgenticContextsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListAgenticContextsCommandOutput, NonNullable<ListAgenticContextsCommandOutput["AgenticContextSummaries"]>[number]> = createPaginator<
  WorkSpacesPaginationConfiguration,
  ListAgenticContextsCommandInput,
  ListAgenticContextsCommandOutput,
  NonNullable<ListAgenticContextsCommandOutput["AgenticContextSummaries"]>[number]
>(WorkSpacesClient, ListAgenticContextsCommand, "NextToken", "NextToken", "MaxResults", "AgenticContextSummaries");
