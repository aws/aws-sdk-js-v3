// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { CloudFormationClient } from "../CloudFormationClient";
import {
  ListStackSetOperationsCommand,
  ListStackSetOperationsCommandInput,
  ListStackSetOperationsCommandOutput,
} from "../commands/ListStackSetOperationsCommand";
import type { CloudFormationPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListStackSetOperations: (
  config: CloudFormationPaginationConfiguration,
  input: ListStackSetOperationsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListStackSetOperationsCommandOutput, NonNullable<ListStackSetOperationsCommandOutput["Summaries"]>[number]> = createPaginator<
  CloudFormationPaginationConfiguration,
  ListStackSetOperationsCommandInput,
  ListStackSetOperationsCommandOutput,
  NonNullable<ListStackSetOperationsCommandOutput["Summaries"]>[number]
>(CloudFormationClient, ListStackSetOperationsCommand, "NextToken", "NextToken", "MaxResults", "Summaries");
