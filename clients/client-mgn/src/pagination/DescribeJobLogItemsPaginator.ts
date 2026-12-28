// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeJobLogItemsCommand,
  DescribeJobLogItemsCommandInput,
  DescribeJobLogItemsCommandOutput,
} from "../commands/DescribeJobLogItemsCommand";
import { MgnClient } from "../MgnClient";
import type { MgnPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeJobLogItems: (
  config: MgnPaginationConfiguration,
  input: DescribeJobLogItemsCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeJobLogItemsCommandOutput, NonNullable<DescribeJobLogItemsCommandOutput["items"]>[number]> = createPaginator<
  MgnPaginationConfiguration,
  DescribeJobLogItemsCommandInput,
  DescribeJobLogItemsCommandOutput,
  NonNullable<DescribeJobLogItemsCommandOutput["items"]>[number]
>(MgnClient, DescribeJobLogItemsCommand, "nextToken", "nextToken", "maxResults", "items");
