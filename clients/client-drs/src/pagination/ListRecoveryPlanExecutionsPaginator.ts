// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListRecoveryPlanExecutionsCommand,
  ListRecoveryPlanExecutionsCommandInput,
  ListRecoveryPlanExecutionsCommandOutput,
} from "../commands/ListRecoveryPlanExecutionsCommand";
import { DrsClient } from "../DrsClient";
import type { DrsPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListRecoveryPlanExecutions: (
  config: DrsPaginationConfiguration,
  input: ListRecoveryPlanExecutionsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListRecoveryPlanExecutionsCommandOutput, NonNullable<ListRecoveryPlanExecutionsCommandOutput["recoveryPlanExecutions"]>[number]> = createPaginator<
  DrsPaginationConfiguration,
  ListRecoveryPlanExecutionsCommandInput,
  ListRecoveryPlanExecutionsCommandOutput,
  NonNullable<ListRecoveryPlanExecutionsCommandOutput["recoveryPlanExecutions"]>[number]
>(DrsClient, ListRecoveryPlanExecutionsCommand, "nextToken", "nextToken", "maxResults", "recoveryPlanExecutions");
