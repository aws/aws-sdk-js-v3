// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  GetResourcesTrendsV2Command,
  GetResourcesTrendsV2CommandInput,
  GetResourcesTrendsV2CommandOutput,
} from "../commands/GetResourcesTrendsV2Command";
import { SecurityHubClient } from "../SecurityHubClient";
import type { SecurityHubPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateGetResourcesTrendsV2: (
  config: SecurityHubPaginationConfiguration,
  input: GetResourcesTrendsV2CommandInput,
  ...rest: any[]
) => ItemsPaginator<GetResourcesTrendsV2CommandOutput, NonNullable<GetResourcesTrendsV2CommandOutput["TrendsMetrics"]>[number]> = createPaginator<
  SecurityHubPaginationConfiguration,
  GetResourcesTrendsV2CommandInput,
  GetResourcesTrendsV2CommandOutput,
  NonNullable<GetResourcesTrendsV2CommandOutput["TrendsMetrics"]>[number]
>(SecurityHubClient, GetResourcesTrendsV2Command, "NextToken", "NextToken", "MaxResults", "TrendsMetrics");
