// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { BatchClient } from "../BatchClient";
import {
  DescribeComputeEnvironmentsCommand,
  DescribeComputeEnvironmentsCommandInput,
  DescribeComputeEnvironmentsCommandOutput,
} from "../commands/DescribeComputeEnvironmentsCommand";
import type { BatchPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeComputeEnvironments: (
  config: BatchPaginationConfiguration,
  input: DescribeComputeEnvironmentsCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeComputeEnvironmentsCommandOutput, NonNullable<DescribeComputeEnvironmentsCommandOutput["computeEnvironments"]>[number]> = createPaginator<
  BatchPaginationConfiguration,
  DescribeComputeEnvironmentsCommandInput,
  DescribeComputeEnvironmentsCommandOutput,
  NonNullable<DescribeComputeEnvironmentsCommandOutput["computeEnvironments"]>[number]
>(BatchClient, DescribeComputeEnvironmentsCommand, "nextToken", "nextToken", "maxResults", "computeEnvironments");
