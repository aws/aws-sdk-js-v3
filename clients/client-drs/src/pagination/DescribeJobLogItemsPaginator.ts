// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeJobLogItemsCommand,
  DescribeJobLogItemsCommandInput,
  DescribeJobLogItemsCommandOutput,
} from "../commands/DescribeJobLogItemsCommand";
import { DrsClient } from "../DrsClient";
import type { DrsPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeJobLogItems: (
  config: DrsPaginationConfiguration,
  input: DescribeJobLogItemsCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeJobLogItemsCommandOutput, NonNullable<DescribeJobLogItemsCommandOutput["items"]>[number]> = createPaginator<
  DrsPaginationConfiguration,
  DescribeJobLogItemsCommandInput,
  DescribeJobLogItemsCommandOutput,
  NonNullable<DescribeJobLogItemsCommandOutput["items"]>[number]
>(DrsClient, DescribeJobLogItemsCommand, "nextToken", "nextToken", "maxResults", "items");
