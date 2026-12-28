// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListCodeReviewJobTasksCommand,
  ListCodeReviewJobTasksCommandInput,
  ListCodeReviewJobTasksCommandOutput,
} from "../commands/ListCodeReviewJobTasksCommand";
import { SecurityAgentClient } from "../SecurityAgentClient";
import type { SecurityAgentPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListCodeReviewJobTasks: (
  config: SecurityAgentPaginationConfiguration,
  input: ListCodeReviewJobTasksCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListCodeReviewJobTasksCommandOutput, NonNullable<ListCodeReviewJobTasksCommandOutput["codeReviewJobTaskSummaries"]>[number]> = createPaginator<
  SecurityAgentPaginationConfiguration,
  ListCodeReviewJobTasksCommandInput,
  ListCodeReviewJobTasksCommandOutput,
  NonNullable<ListCodeReviewJobTasksCommandOutput["codeReviewJobTaskSummaries"]>[number]
>(SecurityAgentClient, ListCodeReviewJobTasksCommand, "nextToken", "nextToken", "maxResults", "codeReviewJobTaskSummaries");
