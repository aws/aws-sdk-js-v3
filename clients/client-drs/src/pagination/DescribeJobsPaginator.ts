// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeJobsCommand,
  DescribeJobsCommandInput,
  DescribeJobsCommandOutput,
} from "../commands/DescribeJobsCommand";
import { DrsClient } from "../DrsClient";
import type { DrsPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeJobs: (
  config: DrsPaginationConfiguration,
  input: DescribeJobsCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeJobsCommandOutput, NonNullable<DescribeJobsCommandOutput["items"]>[number]> = createPaginator<
  DrsPaginationConfiguration,
  DescribeJobsCommandInput,
  DescribeJobsCommandOutput,
  NonNullable<DescribeJobsCommandOutput["items"]>[number]
>(DrsClient, DescribeJobsCommand, "nextToken", "nextToken", "maxResults", "items");
