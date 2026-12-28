// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListRecoveryPlanStepsCommand,
  ListRecoveryPlanStepsCommandInput,
  ListRecoveryPlanStepsCommandOutput,
} from "../commands/ListRecoveryPlanStepsCommand";
import { DrsClient } from "../DrsClient";
import type { DrsPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListRecoveryPlanSteps: (
  config: DrsPaginationConfiguration,
  input: ListRecoveryPlanStepsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListRecoveryPlanStepsCommandOutput, NonNullable<ListRecoveryPlanStepsCommandOutput["recoveryPlanSteps"]>[number]> = createPaginator<
  DrsPaginationConfiguration,
  ListRecoveryPlanStepsCommandInput,
  ListRecoveryPlanStepsCommandOutput,
  NonNullable<ListRecoveryPlanStepsCommandOutput["recoveryPlanSteps"]>[number]
>(DrsClient, ListRecoveryPlanStepsCommand, "nextToken", "nextToken", "maxResults", "recoveryPlanSteps");
