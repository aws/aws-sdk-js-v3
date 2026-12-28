// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { ApplicationDiscoveryServiceClient } from "../ApplicationDiscoveryServiceClient";
import {
  DescribeImportTasksCommand,
  DescribeImportTasksCommandInput,
  DescribeImportTasksCommandOutput,
} from "../commands/DescribeImportTasksCommand";
import type { ApplicationDiscoveryServicePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeImportTasks: (
  config: ApplicationDiscoveryServicePaginationConfiguration,
  input: DescribeImportTasksCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeImportTasksCommandOutput, NonNullable<DescribeImportTasksCommandOutput["tasks"]>[number]> = createPaginator<
  ApplicationDiscoveryServicePaginationConfiguration,
  DescribeImportTasksCommandInput,
  DescribeImportTasksCommandOutput,
  NonNullable<DescribeImportTasksCommandOutput["tasks"]>[number]
>(ApplicationDiscoveryServiceClient, DescribeImportTasksCommand, "nextToken", "nextToken", "maxResults", "tasks");
