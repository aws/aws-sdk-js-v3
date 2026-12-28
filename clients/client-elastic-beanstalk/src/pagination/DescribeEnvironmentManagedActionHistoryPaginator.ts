// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeEnvironmentManagedActionHistoryCommand,
  DescribeEnvironmentManagedActionHistoryCommandInput,
  DescribeEnvironmentManagedActionHistoryCommandOutput,
} from "../commands/DescribeEnvironmentManagedActionHistoryCommand";
import { ElasticBeanstalkClient } from "../ElasticBeanstalkClient";
import type { ElasticBeanstalkPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeEnvironmentManagedActionHistory: (
  config: ElasticBeanstalkPaginationConfiguration,
  input: DescribeEnvironmentManagedActionHistoryCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeEnvironmentManagedActionHistoryCommandOutput, NonNullable<DescribeEnvironmentManagedActionHistoryCommandOutput["ManagedActionHistoryItems"]>[number]> = createPaginator<
  ElasticBeanstalkPaginationConfiguration,
  DescribeEnvironmentManagedActionHistoryCommandInput,
  DescribeEnvironmentManagedActionHistoryCommandOutput,
  NonNullable<DescribeEnvironmentManagedActionHistoryCommandOutput["ManagedActionHistoryItems"]>[number]
>(ElasticBeanstalkClient, DescribeEnvironmentManagedActionHistoryCommand, "NextToken", "NextToken", "MaxItems", "ManagedActionHistoryItems");
