// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { CloudFormationClient } from "../CloudFormationClient";
import {
  ListStackRefactorActionsCommand,
  ListStackRefactorActionsCommandInput,
  ListStackRefactorActionsCommandOutput,
} from "../commands/ListStackRefactorActionsCommand";
import type { CloudFormationPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListStackRefactorActions: (
  config: CloudFormationPaginationConfiguration,
  input: ListStackRefactorActionsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListStackRefactorActionsCommandOutput, NonNullable<ListStackRefactorActionsCommandOutput["StackRefactorActions"]>[number]> = createPaginator<
  CloudFormationPaginationConfiguration,
  ListStackRefactorActionsCommandInput,
  ListStackRefactorActionsCommandOutput,
  NonNullable<ListStackRefactorActionsCommandOutput["StackRefactorActions"]>[number]
>(CloudFormationClient, ListStackRefactorActionsCommand, "NextToken", "NextToken", "MaxResults", "StackRefactorActions");
