// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  GetEstimatedCarbonEmissionsCommand,
  GetEstimatedCarbonEmissionsCommandInput,
  GetEstimatedCarbonEmissionsCommandOutput,
} from "../commands/GetEstimatedCarbonEmissionsCommand";
import { SustainabilityClient } from "../SustainabilityClient";
import type { SustainabilityPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateGetEstimatedCarbonEmissions: (
  config: SustainabilityPaginationConfiguration,
  input: GetEstimatedCarbonEmissionsCommandInput,
  ...rest: any[]
) => ItemsPaginator<GetEstimatedCarbonEmissionsCommandOutput, NonNullable<GetEstimatedCarbonEmissionsCommandOutput["Results"]>[number]> = createPaginator<
  SustainabilityPaginationConfiguration,
  GetEstimatedCarbonEmissionsCommandInput,
  GetEstimatedCarbonEmissionsCommandOutput,
  NonNullable<GetEstimatedCarbonEmissionsCommandOutput["Results"]>[number]
>(SustainabilityClient, GetEstimatedCarbonEmissionsCommand, "NextToken", "NextToken", "MaxResults", "Results");
