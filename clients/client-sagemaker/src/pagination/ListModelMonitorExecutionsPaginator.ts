// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListModelMonitorExecutionsCommand,
  ListModelMonitorExecutionsCommandInput,
  ListModelMonitorExecutionsCommandOutput,
} from "../commands/ListModelMonitorExecutionsCommand";
import { SageMakerClient } from "../SageMakerClient";
import type { SageMakerPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListModelMonitorExecutions: (
  config: SageMakerPaginationConfiguration,
  input: ListModelMonitorExecutionsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListModelMonitorExecutionsCommandOutput, NonNullable<ListModelMonitorExecutionsCommandOutput["ModelMonitorExecutionSummaries"]>[number]> = createPaginator<
  SageMakerPaginationConfiguration,
  ListModelMonitorExecutionsCommandInput,
  ListModelMonitorExecutionsCommandOutput,
  NonNullable<ListModelMonitorExecutionsCommandOutput["ModelMonitorExecutionSummaries"]>[number]
>(SageMakerClient, ListModelMonitorExecutionsCommand, "NextToken", "NextToken", "MaxResults", "ModelMonitorExecutionSummaries");
