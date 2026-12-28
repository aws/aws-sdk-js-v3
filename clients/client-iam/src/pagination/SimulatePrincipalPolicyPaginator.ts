// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  SimulatePrincipalPolicyCommand,
  SimulatePrincipalPolicyCommandInput,
  SimulatePrincipalPolicyCommandOutput,
} from "../commands/SimulatePrincipalPolicyCommand";
import { IAMClient } from "../IAMClient";
import type { IAMPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateSimulatePrincipalPolicy: (
  config: IAMPaginationConfiguration,
  input: SimulatePrincipalPolicyCommandInput,
  ...rest: any[]
) => ItemsPaginator<SimulatePrincipalPolicyCommandOutput, NonNullable<SimulatePrincipalPolicyCommandOutput["EvaluationResults"]>[number]> = createPaginator<
  IAMPaginationConfiguration,
  SimulatePrincipalPolicyCommandInput,
  SimulatePrincipalPolicyCommandOutput,
  NonNullable<SimulatePrincipalPolicyCommandOutput["EvaluationResults"]>[number]
>(IAMClient, SimulatePrincipalPolicyCommand, "Marker", "Marker", "MaxItems", "EvaluationResults");
