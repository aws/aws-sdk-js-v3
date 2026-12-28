// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { CloudFormationClient } from "../CloudFormationClient";
import {
  ListStackRefactorsCommand,
  ListStackRefactorsCommandInput,
  ListStackRefactorsCommandOutput,
} from "../commands/ListStackRefactorsCommand";
import type { CloudFormationPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListStackRefactors: (
  config: CloudFormationPaginationConfiguration,
  input: ListStackRefactorsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListStackRefactorsCommandOutput, NonNullable<ListStackRefactorsCommandOutput["StackRefactorSummaries"]>[number]> = createPaginator<
  CloudFormationPaginationConfiguration,
  ListStackRefactorsCommandInput,
  ListStackRefactorsCommandOutput,
  NonNullable<ListStackRefactorsCommandOutput["StackRefactorSummaries"]>[number]
>(CloudFormationClient, ListStackRefactorsCommand, "NextToken", "NextToken", "MaxResults", "StackRefactorSummaries");
