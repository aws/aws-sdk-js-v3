// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { AppMonetizationClient } from "../AppMonetizationClient";
import {
  GetMetricUsageCommand,
  GetMetricUsageCommandInput,
  GetMetricUsageCommandOutput,
} from "../commands/GetMetricUsageCommand";
import type { AppMonetizationPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateGetMetricUsage: (
  config: AppMonetizationPaginationConfiguration,
  input: GetMetricUsageCommandInput,
  ...rest: any[]
) => ItemsPaginator<GetMetricUsageCommandOutput, NonNullable<GetMetricUsageCommandOutput["usage"]>[number]> = createPaginator<
  AppMonetizationPaginationConfiguration,
  GetMetricUsageCommandInput,
  GetMetricUsageCommandOutput,
  NonNullable<GetMetricUsageCommandOutput["usage"]>[number]
>(AppMonetizationClient, GetMetricUsageCommand, "nextToken", "nextToken", "maxResults", "usage");
