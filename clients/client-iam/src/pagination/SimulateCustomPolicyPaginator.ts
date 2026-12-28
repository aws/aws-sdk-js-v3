// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  SimulateCustomPolicyCommand,
  SimulateCustomPolicyCommandInput,
  SimulateCustomPolicyCommandOutput,
} from "../commands/SimulateCustomPolicyCommand";
import { IAMClient } from "../IAMClient";
import type { IAMPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateSimulateCustomPolicy: (
  config: IAMPaginationConfiguration,
  input: SimulateCustomPolicyCommandInput,
  ...rest: any[]
) => ItemsPaginator<SimulateCustomPolicyCommandOutput, NonNullable<SimulateCustomPolicyCommandOutput["EvaluationResults"]>[number]> = createPaginator<
  IAMPaginationConfiguration,
  SimulateCustomPolicyCommandInput,
  SimulateCustomPolicyCommandOutput,
  NonNullable<SimulateCustomPolicyCommandOutput["EvaluationResults"]>[number]
>(IAMClient, SimulateCustomPolicyCommand, "Marker", "Marker", "MaxItems", "EvaluationResults");
