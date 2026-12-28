// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListClustersCommand,
  ListClustersCommandInput,
  ListClustersCommandOutput,
} from "../commands/ListClustersCommand";
import { Route53RecoveryControlConfigClient } from "../Route53RecoveryControlConfigClient";
import type { Route53RecoveryControlConfigPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListClusters: (
  config: Route53RecoveryControlConfigPaginationConfiguration,
  input: ListClustersCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListClustersCommandOutput, NonNullable<ListClustersCommandOutput["Clusters"]>[number]> = createPaginator<
  Route53RecoveryControlConfigPaginationConfiguration,
  ListClustersCommandInput,
  ListClustersCommandOutput,
  NonNullable<ListClustersCommandOutput["Clusters"]>[number]
>(Route53RecoveryControlConfigClient, ListClustersCommand, "NextToken", "NextToken", "MaxResults", "Clusters");
