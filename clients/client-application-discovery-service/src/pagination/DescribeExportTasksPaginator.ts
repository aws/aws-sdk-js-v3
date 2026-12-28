// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { ApplicationDiscoveryServiceClient } from "../ApplicationDiscoveryServiceClient";
import {
  DescribeExportTasksCommand,
  DescribeExportTasksCommandInput,
  DescribeExportTasksCommandOutput,
} from "../commands/DescribeExportTasksCommand";
import type { ApplicationDiscoveryServicePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeExportTasks: (
  config: ApplicationDiscoveryServicePaginationConfiguration,
  input: DescribeExportTasksCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeExportTasksCommandOutput, NonNullable<DescribeExportTasksCommandOutput["exportsInfo"]>[number]> = createPaginator<
  ApplicationDiscoveryServicePaginationConfiguration,
  DescribeExportTasksCommandInput,
  DescribeExportTasksCommandOutput,
  NonNullable<DescribeExportTasksCommandOutput["exportsInfo"]>[number]
>(ApplicationDiscoveryServiceClient, DescribeExportTasksCommand, "nextToken", "nextToken", "maxResults", "exportsInfo");
