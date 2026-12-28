// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListCloudAutonomousVmClustersCommand,
  ListCloudAutonomousVmClustersCommandInput,
  ListCloudAutonomousVmClustersCommandOutput,
} from "../commands/ListCloudAutonomousVmClustersCommand";
import { OdbClient } from "../OdbClient";
import type { OdbPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListCloudAutonomousVmClusters: (
  config: OdbPaginationConfiguration,
  input: ListCloudAutonomousVmClustersCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListCloudAutonomousVmClustersCommandOutput, NonNullable<ListCloudAutonomousVmClustersCommandOutput["cloudAutonomousVmClusters"]>[number]> = createPaginator<
  OdbPaginationConfiguration,
  ListCloudAutonomousVmClustersCommandInput,
  ListCloudAutonomousVmClustersCommandOutput,
  NonNullable<ListCloudAutonomousVmClustersCommandOutput["cloudAutonomousVmClusters"]>[number]
>(OdbClient, ListCloudAutonomousVmClustersCommand, "nextToken", "nextToken", "maxResults", "cloudAutonomousVmClusters");
