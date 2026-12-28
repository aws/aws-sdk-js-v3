// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeClustersCommand,
  DescribeClustersCommandInput,
  DescribeClustersCommandOutput,
} from "../commands/DescribeClustersCommand";
import { MemoryDBClient } from "../MemoryDBClient";
import type { MemoryDBPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeClusters: (
  config: MemoryDBPaginationConfiguration,
  input: DescribeClustersCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeClustersCommandOutput, NonNullable<DescribeClustersCommandOutput["Clusters"]>[number]> = createPaginator<
  MemoryDBPaginationConfiguration,
  DescribeClustersCommandInput,
  DescribeClustersCommandOutput,
  NonNullable<DescribeClustersCommandOutput["Clusters"]>[number]
>(MemoryDBClient, DescribeClustersCommand, "NextToken", "NextToken", "MaxResults", "Clusters");
