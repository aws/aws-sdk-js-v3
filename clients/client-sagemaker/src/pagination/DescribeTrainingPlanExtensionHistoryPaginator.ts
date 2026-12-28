// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeTrainingPlanExtensionHistoryCommand,
  DescribeTrainingPlanExtensionHistoryCommandInput,
  DescribeTrainingPlanExtensionHistoryCommandOutput,
} from "../commands/DescribeTrainingPlanExtensionHistoryCommand";
import { SageMakerClient } from "../SageMakerClient";
import type { SageMakerPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeTrainingPlanExtensionHistory: (
  config: SageMakerPaginationConfiguration,
  input: DescribeTrainingPlanExtensionHistoryCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeTrainingPlanExtensionHistoryCommandOutput, NonNullable<DescribeTrainingPlanExtensionHistoryCommandOutput["TrainingPlanExtensions"]>[number]> = createPaginator<
  SageMakerPaginationConfiguration,
  DescribeTrainingPlanExtensionHistoryCommandInput,
  DescribeTrainingPlanExtensionHistoryCommandOutput,
  NonNullable<DescribeTrainingPlanExtensionHistoryCommandOutput["TrainingPlanExtensions"]>[number]
>(SageMakerClient, DescribeTrainingPlanExtensionHistoryCommand, "NextToken", "NextToken", "MaxResults", "TrainingPlanExtensions");
