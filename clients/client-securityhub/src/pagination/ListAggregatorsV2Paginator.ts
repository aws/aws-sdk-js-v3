// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListAggregatorsV2Command,
  ListAggregatorsV2CommandInput,
  ListAggregatorsV2CommandOutput,
} from "../commands/ListAggregatorsV2Command";
import { SecurityHubClient } from "../SecurityHubClient";
import type { SecurityHubPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListAggregatorsV2: (
  config: SecurityHubPaginationConfiguration,
  input: ListAggregatorsV2CommandInput,
  ...rest: any[]
) => ItemsPaginator<ListAggregatorsV2CommandOutput, NonNullable<ListAggregatorsV2CommandOutput["AggregatorsV2"]>[number]> = createPaginator<
  SecurityHubPaginationConfiguration,
  ListAggregatorsV2CommandInput,
  ListAggregatorsV2CommandOutput,
  NonNullable<ListAggregatorsV2CommandOutput["AggregatorsV2"]>[number]
>(SecurityHubClient, ListAggregatorsV2Command, "NextToken", "NextToken", "MaxResults", "AggregatorsV2");
