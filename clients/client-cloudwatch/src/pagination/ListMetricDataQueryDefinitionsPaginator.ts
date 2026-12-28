// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { CloudWatchClient } from "../CloudWatchClient";
import {
  ListMetricDataQueryDefinitionsCommand,
  ListMetricDataQueryDefinitionsCommandInput,
  ListMetricDataQueryDefinitionsCommandOutput,
} from "../commands/ListMetricDataQueryDefinitionsCommand";
import type { CloudWatchPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListMetricDataQueryDefinitions: (
  config: CloudWatchPaginationConfiguration,
  input: ListMetricDataQueryDefinitionsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListMetricDataQueryDefinitionsCommandOutput, NonNullable<ListMetricDataQueryDefinitionsCommandOutput["Items"]>[number]> = createPaginator<
  CloudWatchPaginationConfiguration,
  ListMetricDataQueryDefinitionsCommandInput,
  ListMetricDataQueryDefinitionsCommandOutput,
  NonNullable<ListMetricDataQueryDefinitionsCommandOutput["Items"]>[number]
>(CloudWatchClient, ListMetricDataQueryDefinitionsCommand, "NextToken", "NextToken", "MaxResults", "Items");
