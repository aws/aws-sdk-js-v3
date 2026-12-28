// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListFindingAggregatorsCommand,
  ListFindingAggregatorsCommandInput,
  ListFindingAggregatorsCommandOutput,
} from "../commands/ListFindingAggregatorsCommand";
import { SecurityHubClient } from "../SecurityHubClient";
import type { SecurityHubPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListFindingAggregators: (
  config: SecurityHubPaginationConfiguration,
  input: ListFindingAggregatorsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListFindingAggregatorsCommandOutput, NonNullable<ListFindingAggregatorsCommandOutput["FindingAggregators"]>[number]> = createPaginator<
  SecurityHubPaginationConfiguration,
  ListFindingAggregatorsCommandInput,
  ListFindingAggregatorsCommandOutput,
  NonNullable<ListFindingAggregatorsCommandOutput["FindingAggregators"]>[number]
>(SecurityHubClient, ListFindingAggregatorsCommand, "NextToken", "NextToken", "MaxResults", "FindingAggregators");
