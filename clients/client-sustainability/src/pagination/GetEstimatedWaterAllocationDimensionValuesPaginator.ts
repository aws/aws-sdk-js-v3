// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  GetEstimatedWaterAllocationDimensionValuesCommand,
  GetEstimatedWaterAllocationDimensionValuesCommandInput,
  GetEstimatedWaterAllocationDimensionValuesCommandOutput,
} from "../commands/GetEstimatedWaterAllocationDimensionValuesCommand";
import { SustainabilityClient } from "../SustainabilityClient";
import type { SustainabilityPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateGetEstimatedWaterAllocationDimensionValues: (
  config: SustainabilityPaginationConfiguration,
  input: GetEstimatedWaterAllocationDimensionValuesCommandInput,
  ...rest: any[]
) => ItemsPaginator<GetEstimatedWaterAllocationDimensionValuesCommandOutput, NonNullable<GetEstimatedWaterAllocationDimensionValuesCommandOutput["Results"]>[number]> = createPaginator<
  SustainabilityPaginationConfiguration,
  GetEstimatedWaterAllocationDimensionValuesCommandInput,
  GetEstimatedWaterAllocationDimensionValuesCommandOutput,
  NonNullable<GetEstimatedWaterAllocationDimensionValuesCommandOutput["Results"]>[number]
>(SustainabilityClient, GetEstimatedWaterAllocationDimensionValuesCommand, "NextToken", "NextToken", "MaxResults", "Results");
