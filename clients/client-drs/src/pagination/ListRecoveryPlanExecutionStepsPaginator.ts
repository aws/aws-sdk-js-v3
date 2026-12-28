// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListRecoveryPlanExecutionStepsCommand,
  ListRecoveryPlanExecutionStepsCommandInput,
  ListRecoveryPlanExecutionStepsCommandOutput,
} from "../commands/ListRecoveryPlanExecutionStepsCommand";
import { DrsClient } from "../DrsClient";
import type { DrsPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListRecoveryPlanExecutionSteps: (
  config: DrsPaginationConfiguration,
  input: ListRecoveryPlanExecutionStepsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListRecoveryPlanExecutionStepsCommandOutput, NonNullable<ListRecoveryPlanExecutionStepsCommandOutput["recoveryPlanExecutionSteps"]>[number]> = createPaginator<
  DrsPaginationConfiguration,
  ListRecoveryPlanExecutionStepsCommandInput,
  ListRecoveryPlanExecutionStepsCommandOutput,
  NonNullable<ListRecoveryPlanExecutionStepsCommandOutput["recoveryPlanExecutionSteps"]>[number]
>(DrsClient, ListRecoveryPlanExecutionStepsCommand, "nextToken", "nextToken", "maxResults", "recoveryPlanExecutionSteps");
