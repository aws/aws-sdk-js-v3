// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  GetSamplingStatisticSummariesCommand,
  GetSamplingStatisticSummariesCommandInput,
  GetSamplingStatisticSummariesCommandOutput,
} from "../commands/GetSamplingStatisticSummariesCommand";
import { XRayClient } from "../XRayClient";
import type { XRayPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateGetSamplingStatisticSummaries: (
  config: XRayPaginationConfiguration,
  input: GetSamplingStatisticSummariesCommandInput,
  ...rest: any[]
) => ItemsPaginator<GetSamplingStatisticSummariesCommandOutput, NonNullable<GetSamplingStatisticSummariesCommandOutput["SamplingStatisticSummaries"]>[number]> = createPaginator<
  XRayPaginationConfiguration,
  GetSamplingStatisticSummariesCommandInput,
  GetSamplingStatisticSummariesCommandOutput,
  NonNullable<GetSamplingStatisticSummariesCommandOutput["SamplingStatisticSummaries"]>[number]
>(XRayClient, GetSamplingStatisticSummariesCommand, "NextToken", "NextToken", "", "SamplingStatisticSummaries");
