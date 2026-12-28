// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListClusterOperationsV2Command,
  ListClusterOperationsV2CommandInput,
  ListClusterOperationsV2CommandOutput,
} from "../commands/ListClusterOperationsV2Command";
import { KafkaClient } from "../KafkaClient";
import type { KafkaPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListClusterOperationsV2: (
  config: KafkaPaginationConfiguration,
  input: ListClusterOperationsV2CommandInput,
  ...rest: any[]
) => ItemsPaginator<ListClusterOperationsV2CommandOutput, NonNullable<ListClusterOperationsV2CommandOutput["ClusterOperationInfoList"]>[number]> = createPaginator<
  KafkaPaginationConfiguration,
  ListClusterOperationsV2CommandInput,
  ListClusterOperationsV2CommandOutput,
  NonNullable<ListClusterOperationsV2CommandOutput["ClusterOperationInfoList"]>[number]
>(KafkaClient, ListClusterOperationsV2Command, "NextToken", "NextToken", "MaxResults", "ClusterOperationInfoList");
