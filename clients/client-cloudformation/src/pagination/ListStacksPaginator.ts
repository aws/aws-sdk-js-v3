// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { CloudFormationClient } from "../CloudFormationClient";
import { ListStacksCommand, ListStacksCommandInput, ListStacksCommandOutput } from "../commands/ListStacksCommand";
import type { CloudFormationPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListStacks: (
  config: CloudFormationPaginationConfiguration,
  input: ListStacksCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListStacksCommandOutput, NonNullable<ListStacksCommandOutput["StackSummaries"]>[number]> = createPaginator<
  CloudFormationPaginationConfiguration,
  ListStacksCommandInput,
  ListStacksCommandOutput,
  NonNullable<ListStacksCommandOutput["StackSummaries"]>[number]
>(CloudFormationClient, ListStacksCommand, "NextToken", "NextToken", "", "StackSummaries");
