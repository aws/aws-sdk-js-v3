// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeInventoryDeletionsCommand,
  DescribeInventoryDeletionsCommandInput,
  DescribeInventoryDeletionsCommandOutput,
} from "../commands/DescribeInventoryDeletionsCommand";
import { SSMClient } from "../SSMClient";
import type { SSMPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeInventoryDeletions: (
  config: SSMPaginationConfiguration,
  input: DescribeInventoryDeletionsCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeInventoryDeletionsCommandOutput, NonNullable<DescribeInventoryDeletionsCommandOutput["InventoryDeletions"]>[number]> = createPaginator<
  SSMPaginationConfiguration,
  DescribeInventoryDeletionsCommandInput,
  DescribeInventoryDeletionsCommandOutput,
  NonNullable<DescribeInventoryDeletionsCommandOutput["InventoryDeletions"]>[number]
>(SSMClient, DescribeInventoryDeletionsCommand, "NextToken", "NextToken", "MaxResults", "InventoryDeletions");
