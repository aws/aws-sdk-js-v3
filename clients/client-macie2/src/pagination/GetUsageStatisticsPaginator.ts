// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  GetUsageStatisticsCommand,
  GetUsageStatisticsCommandInput,
  GetUsageStatisticsCommandOutput,
} from "../commands/GetUsageStatisticsCommand";
import { Macie2Client } from "../Macie2Client";
import type { Macie2PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateGetUsageStatistics: (
  config: Macie2PaginationConfiguration,
  input: GetUsageStatisticsCommandInput,
  ...rest: any[]
) => ItemsPaginator<GetUsageStatisticsCommandOutput, NonNullable<GetUsageStatisticsCommandOutput["records"]>[number]> = createPaginator<
  Macie2PaginationConfiguration,
  GetUsageStatisticsCommandInput,
  GetUsageStatisticsCommandOutput,
  NonNullable<GetUsageStatisticsCommandOutput["records"]>[number]
>(Macie2Client, GetUsageStatisticsCommand, "nextToken", "nextToken", "maxResults", "records");
