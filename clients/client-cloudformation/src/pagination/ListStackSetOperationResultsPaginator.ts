// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { CloudFormationClient } from "../CloudFormationClient";
import {
  ListStackSetOperationResultsCommand,
  ListStackSetOperationResultsCommandInput,
  ListStackSetOperationResultsCommandOutput,
} from "../commands/ListStackSetOperationResultsCommand";
import type { CloudFormationPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListStackSetOperationResults: (
  config: CloudFormationPaginationConfiguration,
  input: ListStackSetOperationResultsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListStackSetOperationResultsCommandOutput, NonNullable<ListStackSetOperationResultsCommandOutput["Summaries"]>[number]> = createPaginator<
  CloudFormationPaginationConfiguration,
  ListStackSetOperationResultsCommandInput,
  ListStackSetOperationResultsCommandOutput,
  NonNullable<ListStackSetOperationResultsCommandOutput["Summaries"]>[number]
>(CloudFormationClient, ListStackSetOperationResultsCommand, "NextToken", "NextToken", "MaxResults", "Summaries");
