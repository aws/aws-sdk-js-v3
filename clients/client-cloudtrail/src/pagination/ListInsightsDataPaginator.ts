// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { CloudTrailClient } from "../CloudTrailClient";
import {
  ListInsightsDataCommand,
  ListInsightsDataCommandInput,
  ListInsightsDataCommandOutput,
} from "../commands/ListInsightsDataCommand";
import type { CloudTrailPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListInsightsData: (
  config: CloudTrailPaginationConfiguration,
  input: ListInsightsDataCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListInsightsDataCommandOutput, NonNullable<ListInsightsDataCommandOutput["Events"]>[number]> = createPaginator<
  CloudTrailPaginationConfiguration,
  ListInsightsDataCommandInput,
  ListInsightsDataCommandOutput,
  NonNullable<ListInsightsDataCommandOutput["Events"]>[number]
>(CloudTrailClient, ListInsightsDataCommand, "NextToken", "NextToken", "MaxResults", "Events");
