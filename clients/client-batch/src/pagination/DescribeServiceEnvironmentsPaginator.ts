// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { BatchClient } from "../BatchClient";
import {
  DescribeServiceEnvironmentsCommand,
  DescribeServiceEnvironmentsCommandInput,
  DescribeServiceEnvironmentsCommandOutput,
} from "../commands/DescribeServiceEnvironmentsCommand";
import type { BatchPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeServiceEnvironments: (
  config: BatchPaginationConfiguration,
  input: DescribeServiceEnvironmentsCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeServiceEnvironmentsCommandOutput, NonNullable<DescribeServiceEnvironmentsCommandOutput["serviceEnvironments"]>[number]> = createPaginator<
  BatchPaginationConfiguration,
  DescribeServiceEnvironmentsCommandInput,
  DescribeServiceEnvironmentsCommandOutput,
  NonNullable<DescribeServiceEnvironmentsCommandOutput["serviceEnvironments"]>[number]
>(BatchClient, DescribeServiceEnvironmentsCommand, "nextToken", "nextToken", "maxResults", "serviceEnvironments");
