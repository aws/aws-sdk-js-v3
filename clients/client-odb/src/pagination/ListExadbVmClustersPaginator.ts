// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListExadbVmClustersCommand,
  ListExadbVmClustersCommandInput,
  ListExadbVmClustersCommandOutput,
} from "../commands/ListExadbVmClustersCommand";
import { OdbClient } from "../OdbClient";
import type { OdbPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListExadbVmClusters: (
  config: OdbPaginationConfiguration,
  input: ListExadbVmClustersCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListExadbVmClustersCommandOutput, NonNullable<ListExadbVmClustersCommandOutput["exadbVmClusters"]>[number]> = createPaginator<
  OdbPaginationConfiguration,
  ListExadbVmClustersCommandInput,
  ListExadbVmClustersCommandOutput,
  NonNullable<ListExadbVmClustersCommandOutput["exadbVmClusters"]>[number]
>(OdbClient, ListExadbVmClustersCommand, "nextToken", "nextToken", "maxResults", "exadbVmClusters");
