// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { CloudFormationClient } from "../CloudFormationClient";
import {
  ListStackResourcesCommand,
  ListStackResourcesCommandInput,
  ListStackResourcesCommandOutput,
} from "../commands/ListStackResourcesCommand";
import type { CloudFormationPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListStackResources: (
  config: CloudFormationPaginationConfiguration,
  input: ListStackResourcesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListStackResourcesCommandOutput, NonNullable<ListStackResourcesCommandOutput["StackResourceSummaries"]>[number]> = createPaginator<
  CloudFormationPaginationConfiguration,
  ListStackResourcesCommandInput,
  ListStackResourcesCommandOutput,
  NonNullable<ListStackResourcesCommandOutput["StackResourceSummaries"]>[number]
>(CloudFormationClient, ListStackResourcesCommand, "NextToken", "NextToken", "", "StackResourceSummaries");
