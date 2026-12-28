// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeAccessPointsCommand,
  DescribeAccessPointsCommandInput,
  DescribeAccessPointsCommandOutput,
} from "../commands/DescribeAccessPointsCommand";
import { EFSClient } from "../EFSClient";
import type { EFSPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeAccessPoints: (
  config: EFSPaginationConfiguration,
  input: DescribeAccessPointsCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeAccessPointsCommandOutput, NonNullable<DescribeAccessPointsCommandOutput["AccessPoints"]>[number]> = createPaginator<
  EFSPaginationConfiguration,
  DescribeAccessPointsCommandInput,
  DescribeAccessPointsCommandOutput,
  NonNullable<DescribeAccessPointsCommandOutput["AccessPoints"]>[number]
>(EFSClient, DescribeAccessPointsCommand, "NextToken", "NextToken", "MaxResults", "AccessPoints");
