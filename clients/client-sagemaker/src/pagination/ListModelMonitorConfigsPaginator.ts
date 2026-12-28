// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListModelMonitorConfigsCommand,
  ListModelMonitorConfigsCommandInput,
  ListModelMonitorConfigsCommandOutput,
} from "../commands/ListModelMonitorConfigsCommand";
import { SageMakerClient } from "../SageMakerClient";
import type { SageMakerPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListModelMonitorConfigs: (
  config: SageMakerPaginationConfiguration,
  input: ListModelMonitorConfigsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListModelMonitorConfigsCommandOutput, NonNullable<ListModelMonitorConfigsCommandOutput["ModelMonitorConfigSummaries"]>[number]> = createPaginator<
  SageMakerPaginationConfiguration,
  ListModelMonitorConfigsCommandInput,
  ListModelMonitorConfigsCommandOutput,
  NonNullable<ListModelMonitorConfigsCommandOutput["ModelMonitorConfigSummaries"]>[number]
>(SageMakerClient, ListModelMonitorConfigsCommand, "NextToken", "NextToken", "MaxResults", "ModelMonitorConfigSummaries");
