// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListClusterSchedulerConfigsCommand,
  ListClusterSchedulerConfigsCommandInput,
  ListClusterSchedulerConfigsCommandOutput,
} from "../commands/ListClusterSchedulerConfigsCommand";
import { SageMakerClient } from "../SageMakerClient";
import type { SageMakerPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListClusterSchedulerConfigs: (
  config: SageMakerPaginationConfiguration,
  input: ListClusterSchedulerConfigsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListClusterSchedulerConfigsCommandOutput, NonNullable<ListClusterSchedulerConfigsCommandOutput["ClusterSchedulerConfigSummaries"]>[number]> = createPaginator<
  SageMakerPaginationConfiguration,
  ListClusterSchedulerConfigsCommandInput,
  ListClusterSchedulerConfigsCommandOutput,
  NonNullable<ListClusterSchedulerConfigsCommandOutput["ClusterSchedulerConfigSummaries"]>[number]
>(SageMakerClient, ListClusterSchedulerConfigsCommand, "NextToken", "NextToken", "MaxResults", "ClusterSchedulerConfigSummaries");
