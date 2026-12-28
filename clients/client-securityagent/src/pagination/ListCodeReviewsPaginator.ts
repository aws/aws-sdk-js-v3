// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListCodeReviewsCommand,
  ListCodeReviewsCommandInput,
  ListCodeReviewsCommandOutput,
} from "../commands/ListCodeReviewsCommand";
import { SecurityAgentClient } from "../SecurityAgentClient";
import type { SecurityAgentPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListCodeReviews: (
  config: SecurityAgentPaginationConfiguration,
  input: ListCodeReviewsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListCodeReviewsCommandOutput, NonNullable<ListCodeReviewsCommandOutput["codeReviewSummaries"]>[number]> = createPaginator<
  SecurityAgentPaginationConfiguration,
  ListCodeReviewsCommandInput,
  ListCodeReviewsCommandOutput,
  NonNullable<ListCodeReviewsCommandOutput["codeReviewSummaries"]>[number]
>(SecurityAgentClient, ListCodeReviewsCommand, "nextToken", "nextToken", "maxResults", "codeReviewSummaries");
