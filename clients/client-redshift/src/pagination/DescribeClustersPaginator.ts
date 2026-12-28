// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeClustersCommand,
  DescribeClustersCommandInput,
  DescribeClustersCommandOutput,
} from "../commands/DescribeClustersCommand";
import { RedshiftClient } from "../RedshiftClient";
import type { RedshiftPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeClusters: (
  config: RedshiftPaginationConfiguration,
  input: DescribeClustersCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeClustersCommandOutput, NonNullable<DescribeClustersCommandOutput["Clusters"]>[number]> = createPaginator<
  RedshiftPaginationConfiguration,
  DescribeClustersCommandInput,
  DescribeClustersCommandOutput,
  NonNullable<DescribeClustersCommandOutput["Clusters"]>[number]
>(RedshiftClient, DescribeClustersCommand, "Marker", "Marker", "MaxRecords", "Clusters");
