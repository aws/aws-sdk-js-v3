// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeDataSourcesCommand,
  DescribeDataSourcesCommandInput,
  DescribeDataSourcesCommandOutput,
} from "../commands/DescribeDataSourcesCommand";
import { MachineLearningClient } from "../MachineLearningClient";
import type { MachineLearningPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeDataSources: (
  config: MachineLearningPaginationConfiguration,
  input: DescribeDataSourcesCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeDataSourcesCommandOutput, NonNullable<DescribeDataSourcesCommandOutput["Results"]>[number]> = createPaginator<
  MachineLearningPaginationConfiguration,
  DescribeDataSourcesCommandInput,
  DescribeDataSourcesCommandOutput,
  NonNullable<DescribeDataSourcesCommandOutput["Results"]>[number]
>(MachineLearningClient, DescribeDataSourcesCommand, "NextToken", "NextToken", "Limit", "Results");
