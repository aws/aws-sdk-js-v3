// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListClustersV2Command,
  ListClustersV2CommandInput,
  ListClustersV2CommandOutput,
} from "../commands/ListClustersV2Command";
import { KafkaClient } from "../KafkaClient";
import type { KafkaPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListClustersV2: (
  config: KafkaPaginationConfiguration,
  input: ListClustersV2CommandInput,
  ...rest: any[]
) => ItemsPaginator<ListClustersV2CommandOutput, NonNullable<ListClustersV2CommandOutput["ClusterInfoList"]>[number]> = createPaginator<
  KafkaPaginationConfiguration,
  ListClustersV2CommandInput,
  ListClustersV2CommandOutput,
  NonNullable<ListClustersV2CommandOutput["ClusterInfoList"]>[number]
>(KafkaClient, ListClustersV2Command, "NextToken", "NextToken", "MaxResults", "ClusterInfoList");
