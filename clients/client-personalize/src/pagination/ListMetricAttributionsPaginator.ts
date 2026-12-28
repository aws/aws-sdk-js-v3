// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListMetricAttributionsCommand,
  ListMetricAttributionsCommandInput,
  ListMetricAttributionsCommandOutput,
} from "../commands/ListMetricAttributionsCommand";
import { PersonalizeClient } from "../PersonalizeClient";
import type { PersonalizePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListMetricAttributions: (
  config: PersonalizePaginationConfiguration,
  input: ListMetricAttributionsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListMetricAttributionsCommandOutput, NonNullable<ListMetricAttributionsCommandOutput["metricAttributions"]>[number]> = createPaginator<
  PersonalizePaginationConfiguration,
  ListMetricAttributionsCommandInput,
  ListMetricAttributionsCommandOutput,
  NonNullable<ListMetricAttributionsCommandOutput["metricAttributions"]>[number]
>(PersonalizeClient, ListMetricAttributionsCommand, "nextToken", "nextToken", "maxResults", "metricAttributions");
