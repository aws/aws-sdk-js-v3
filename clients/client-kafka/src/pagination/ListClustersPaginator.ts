// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListClustersCommand,
  ListClustersCommandInput,
  ListClustersCommandOutput,
} from "../commands/ListClustersCommand";
import { KafkaClient } from "../KafkaClient";
import type { KafkaPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListClusters: (
  config: KafkaPaginationConfiguration,
  input: ListClustersCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListClustersCommandOutput, NonNullable<ListClustersCommandOutput["ClusterInfoList"]>[number]> = createPaginator<
  KafkaPaginationConfiguration,
  ListClustersCommandInput,
  ListClustersCommandOutput,
  NonNullable<ListClustersCommandOutput["ClusterInfoList"]>[number]
>(KafkaClient, ListClustersCommand, "NextToken", "NextToken", "MaxResults", "ClusterInfoList");
