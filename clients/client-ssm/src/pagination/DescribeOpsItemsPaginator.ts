// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeOpsItemsCommand,
  DescribeOpsItemsCommandInput,
  DescribeOpsItemsCommandOutput,
} from "../commands/DescribeOpsItemsCommand";
import { SSMClient } from "../SSMClient";
import type { SSMPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeOpsItems: (
  config: SSMPaginationConfiguration,
  input: DescribeOpsItemsCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeOpsItemsCommandOutput, NonNullable<DescribeOpsItemsCommandOutput["OpsItemSummaries"]>[number]> = createPaginator<
  SSMPaginationConfiguration,
  DescribeOpsItemsCommandInput,
  DescribeOpsItemsCommandOutput,
  NonNullable<DescribeOpsItemsCommandOutput["OpsItemSummaries"]>[number]
>(SSMClient, DescribeOpsItemsCommand, "NextToken", "NextToken", "MaxResults", "OpsItemSummaries");
