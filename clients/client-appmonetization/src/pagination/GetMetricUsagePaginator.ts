// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { Paginator } from "@smithy/types";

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
) => Paginator<GetMetricUsageCommandOutput> = createPaginator<
  AppMonetizationPaginationConfiguration,
  GetMetricUsageCommandInput,
  GetMetricUsageCommandOutput
>(AppMonetizationClient, GetMetricUsageCommand, "nextToken", "nextToken", "maxResults");
