// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListCloudVmClustersCommand,
  ListCloudVmClustersCommandInput,
  ListCloudVmClustersCommandOutput,
} from "../commands/ListCloudVmClustersCommand";
import { OdbClient } from "../OdbClient";
import type { OdbPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListCloudVmClusters: (
  config: OdbPaginationConfiguration,
  input: ListCloudVmClustersCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListCloudVmClustersCommandOutput, NonNullable<ListCloudVmClustersCommandOutput["cloudVmClusters"]>[number]> = createPaginator<
  OdbPaginationConfiguration,
  ListCloudVmClustersCommandInput,
  ListCloudVmClustersCommandOutput,
  NonNullable<ListCloudVmClustersCommandOutput["cloudVmClusters"]>[number]
>(OdbClient, ListCloudVmClustersCommand, "nextToken", "nextToken", "maxResults", "cloudVmClusters");
