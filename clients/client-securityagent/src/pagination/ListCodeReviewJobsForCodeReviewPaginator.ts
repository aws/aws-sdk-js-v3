// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListCodeReviewJobsForCodeReviewCommand,
  ListCodeReviewJobsForCodeReviewCommandInput,
  ListCodeReviewJobsForCodeReviewCommandOutput,
} from "../commands/ListCodeReviewJobsForCodeReviewCommand";
import { SecurityAgentClient } from "../SecurityAgentClient";
import type { SecurityAgentPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListCodeReviewJobsForCodeReview: (
  config: SecurityAgentPaginationConfiguration,
  input: ListCodeReviewJobsForCodeReviewCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListCodeReviewJobsForCodeReviewCommandOutput, NonNullable<ListCodeReviewJobsForCodeReviewCommandOutput["codeReviewJobSummaries"]>[number]> = createPaginator<
  SecurityAgentPaginationConfiguration,
  ListCodeReviewJobsForCodeReviewCommandInput,
  ListCodeReviewJobsForCodeReviewCommandOutput,
  NonNullable<ListCodeReviewJobsForCodeReviewCommandOutput["codeReviewJobSummaries"]>[number]
>(SecurityAgentClient, ListCodeReviewJobsForCodeReviewCommand, "nextToken", "nextToken", "maxResults", "codeReviewJobSummaries");
