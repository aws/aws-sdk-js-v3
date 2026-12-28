// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  GetEstimatedWaterAllocationCommand,
  GetEstimatedWaterAllocationCommandInput,
  GetEstimatedWaterAllocationCommandOutput,
} from "../commands/GetEstimatedWaterAllocationCommand";
import { SustainabilityClient } from "../SustainabilityClient";
import type { SustainabilityPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateGetEstimatedWaterAllocation: (
  config: SustainabilityPaginationConfiguration,
  input: GetEstimatedWaterAllocationCommandInput,
  ...rest: any[]
) => ItemsPaginator<GetEstimatedWaterAllocationCommandOutput, NonNullable<GetEstimatedWaterAllocationCommandOutput["Results"]>[number]> = createPaginator<
  SustainabilityPaginationConfiguration,
  GetEstimatedWaterAllocationCommandInput,
  GetEstimatedWaterAllocationCommandOutput,
  NonNullable<GetEstimatedWaterAllocationCommandOutput["Results"]>[number]
>(SustainabilityClient, GetEstimatedWaterAllocationCommand, "NextToken", "NextToken", "MaxResults", "Results");
