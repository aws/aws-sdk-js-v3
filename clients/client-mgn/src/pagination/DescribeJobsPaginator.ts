// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeJobsCommand,
  DescribeJobsCommandInput,
  DescribeJobsCommandOutput,
} from "../commands/DescribeJobsCommand";
import { MgnClient } from "../MgnClient";
import type { MgnPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeJobs: (
  config: MgnPaginationConfiguration,
  input: DescribeJobsCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeJobsCommandOutput, NonNullable<DescribeJobsCommandOutput["items"]>[number]> = createPaginator<
  MgnPaginationConfiguration,
  DescribeJobsCommandInput,
  DescribeJobsCommandOutput,
  NonNullable<DescribeJobsCommandOutput["items"]>[number]
>(MgnClient, DescribeJobsCommand, "nextToken", "nextToken", "maxResults", "items");
