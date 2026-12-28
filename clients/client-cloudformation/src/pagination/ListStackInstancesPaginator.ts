// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { CloudFormationClient } from "../CloudFormationClient";
import {
  ListStackInstancesCommand,
  ListStackInstancesCommandInput,
  ListStackInstancesCommandOutput,
} from "../commands/ListStackInstancesCommand";
import type { CloudFormationPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListStackInstances: (
  config: CloudFormationPaginationConfiguration,
  input: ListStackInstancesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListStackInstancesCommandOutput, NonNullable<ListStackInstancesCommandOutput["Summaries"]>[number]> = createPaginator<
  CloudFormationPaginationConfiguration,
  ListStackInstancesCommandInput,
  ListStackInstancesCommandOutput,
  NonNullable<ListStackInstancesCommandOutput["Summaries"]>[number]
>(CloudFormationClient, ListStackInstancesCommand, "NextToken", "NextToken", "MaxResults", "Summaries");
