// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { GetInsightsCommand, GetInsightsCommandInput, GetInsightsCommandOutput } from "../commands/GetInsightsCommand";
import { SecurityHubClient } from "../SecurityHubClient";
import type { SecurityHubPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateGetInsights: (
  config: SecurityHubPaginationConfiguration,
  input: GetInsightsCommandInput,
  ...rest: any[]
) => ItemsPaginator<GetInsightsCommandOutput, NonNullable<GetInsightsCommandOutput["Insights"]>[number]> = createPaginator<
  SecurityHubPaginationConfiguration,
  GetInsightsCommandInput,
  GetInsightsCommandOutput,
  NonNullable<GetInsightsCommandOutput["Insights"]>[number]
>(SecurityHubClient, GetInsightsCommand, "NextToken", "NextToken", "MaxResults", "Insights");
