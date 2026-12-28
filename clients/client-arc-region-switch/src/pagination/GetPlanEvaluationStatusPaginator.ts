// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { ARCRegionSwitchClient } from "../ARCRegionSwitchClient";
import {
  GetPlanEvaluationStatusCommand,
  GetPlanEvaluationStatusCommandInput,
  GetPlanEvaluationStatusCommandOutput,
} from "../commands/GetPlanEvaluationStatusCommand";
import type { ARCRegionSwitchPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateGetPlanEvaluationStatus: (
  config: ARCRegionSwitchPaginationConfiguration,
  input: GetPlanEvaluationStatusCommandInput,
  ...rest: any[]
) => ItemsPaginator<GetPlanEvaluationStatusCommandOutput, NonNullable<GetPlanEvaluationStatusCommandOutput["warnings"]>[number]> = createPaginator<
  ARCRegionSwitchPaginationConfiguration,
  GetPlanEvaluationStatusCommandInput,
  GetPlanEvaluationStatusCommandOutput,
  NonNullable<GetPlanEvaluationStatusCommandOutput["warnings"]>[number]
>(ARCRegionSwitchClient, GetPlanEvaluationStatusCommand, "nextToken", "nextToken", "maxResults", "warnings");
