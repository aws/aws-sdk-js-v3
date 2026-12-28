// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { ARCRegionSwitchClient } from "../ARCRegionSwitchClient";
import {
  GetPlanExecutionCommand,
  GetPlanExecutionCommandInput,
  GetPlanExecutionCommandOutput,
} from "../commands/GetPlanExecutionCommand";
import type { ARCRegionSwitchPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateGetPlanExecution: (
  config: ARCRegionSwitchPaginationConfiguration,
  input: GetPlanExecutionCommandInput,
  ...rest: any[]
) => ItemsPaginator<GetPlanExecutionCommandOutput, NonNullable<GetPlanExecutionCommandOutput["stepStates"]>[number]> = createPaginator<
  ARCRegionSwitchPaginationConfiguration,
  GetPlanExecutionCommandInput,
  GetPlanExecutionCommandOutput,
  NonNullable<GetPlanExecutionCommandOutput["stepStates"]>[number]
>(ARCRegionSwitchClient, GetPlanExecutionCommand, "nextToken", "nextToken", "maxResults", "stepStates");
