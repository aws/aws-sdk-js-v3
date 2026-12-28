// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  GetEstimatedCarbonEmissionsDimensionValuesCommand,
  GetEstimatedCarbonEmissionsDimensionValuesCommandInput,
  GetEstimatedCarbonEmissionsDimensionValuesCommandOutput,
} from "../commands/GetEstimatedCarbonEmissionsDimensionValuesCommand";
import { SustainabilityClient } from "../SustainabilityClient";
import type { SustainabilityPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateGetEstimatedCarbonEmissionsDimensionValues: (
  config: SustainabilityPaginationConfiguration,
  input: GetEstimatedCarbonEmissionsDimensionValuesCommandInput,
  ...rest: any[]
) => ItemsPaginator<GetEstimatedCarbonEmissionsDimensionValuesCommandOutput, NonNullable<GetEstimatedCarbonEmissionsDimensionValuesCommandOutput["Results"]>[number]> = createPaginator<
  SustainabilityPaginationConfiguration,
  GetEstimatedCarbonEmissionsDimensionValuesCommandInput,
  GetEstimatedCarbonEmissionsDimensionValuesCommandOutput,
  NonNullable<GetEstimatedCarbonEmissionsDimensionValuesCommandOutput["Results"]>[number]
>(SustainabilityClient, GetEstimatedCarbonEmissionsDimensionValuesCommand, "NextToken", "NextToken", "MaxResults", "Results");
