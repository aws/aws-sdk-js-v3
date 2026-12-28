// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListInsightsCommand,
  ListInsightsCommandInput,
  ListInsightsCommandOutput,
} from "../commands/ListInsightsCommand";
import { EKSClient } from "../EKSClient";
import type { EKSPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListInsights: (
  config: EKSPaginationConfiguration,
  input: ListInsightsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListInsightsCommandOutput, NonNullable<ListInsightsCommandOutput["insights"]>[number]> = createPaginator<
  EKSPaginationConfiguration,
  ListInsightsCommandInput,
  ListInsightsCommandOutput,
  NonNullable<ListInsightsCommandOutput["insights"]>[number]
>(EKSClient, ListInsightsCommand, "nextToken", "nextToken", "maxResults", "insights");
