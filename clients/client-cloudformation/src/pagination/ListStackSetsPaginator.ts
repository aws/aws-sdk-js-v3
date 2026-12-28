// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { CloudFormationClient } from "../CloudFormationClient";
import {
  ListStackSetsCommand,
  ListStackSetsCommandInput,
  ListStackSetsCommandOutput,
} from "../commands/ListStackSetsCommand";
import type { CloudFormationPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListStackSets: (
  config: CloudFormationPaginationConfiguration,
  input: ListStackSetsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListStackSetsCommandOutput, NonNullable<ListStackSetsCommandOutput["Summaries"]>[number]> = createPaginator<
  CloudFormationPaginationConfiguration,
  ListStackSetsCommandInput,
  ListStackSetsCommandOutput,
  NonNullable<ListStackSetsCommandOutput["Summaries"]>[number]
>(CloudFormationClient, ListStackSetsCommand, "NextToken", "NextToken", "MaxResults", "Summaries");
