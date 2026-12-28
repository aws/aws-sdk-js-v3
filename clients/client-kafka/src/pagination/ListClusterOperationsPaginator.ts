// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListClusterOperationsCommand,
  ListClusterOperationsCommandInput,
  ListClusterOperationsCommandOutput,
} from "../commands/ListClusterOperationsCommand";
import { KafkaClient } from "../KafkaClient";
import type { KafkaPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListClusterOperations: (
  config: KafkaPaginationConfiguration,
  input: ListClusterOperationsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListClusterOperationsCommandOutput, NonNullable<ListClusterOperationsCommandOutput["ClusterOperationInfoList"]>[number]> = createPaginator<
  KafkaPaginationConfiguration,
  ListClusterOperationsCommandInput,
  ListClusterOperationsCommandOutput,
  NonNullable<ListClusterOperationsCommandOutput["ClusterOperationInfoList"]>[number]
>(KafkaClient, ListClusterOperationsCommand, "NextToken", "NextToken", "MaxResults", "ClusterOperationInfoList");
