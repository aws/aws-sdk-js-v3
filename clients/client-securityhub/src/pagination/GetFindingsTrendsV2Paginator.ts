// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  GetFindingsTrendsV2Command,
  GetFindingsTrendsV2CommandInput,
  GetFindingsTrendsV2CommandOutput,
} from "../commands/GetFindingsTrendsV2Command";
import { SecurityHubClient } from "../SecurityHubClient";
import type { SecurityHubPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateGetFindingsTrendsV2: (
  config: SecurityHubPaginationConfiguration,
  input: GetFindingsTrendsV2CommandInput,
  ...rest: any[]
) => ItemsPaginator<GetFindingsTrendsV2CommandOutput, NonNullable<GetFindingsTrendsV2CommandOutput["TrendsMetrics"]>[number]> = createPaginator<
  SecurityHubPaginationConfiguration,
  GetFindingsTrendsV2CommandInput,
  GetFindingsTrendsV2CommandOutput,
  NonNullable<GetFindingsTrendsV2CommandOutput["TrendsMetrics"]>[number]
>(SecurityHubClient, GetFindingsTrendsV2Command, "NextToken", "NextToken", "MaxResults", "TrendsMetrics");
