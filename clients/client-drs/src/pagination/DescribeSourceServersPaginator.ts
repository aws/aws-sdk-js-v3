// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeSourceServersCommand,
  DescribeSourceServersCommandInput,
  DescribeSourceServersCommandOutput,
} from "../commands/DescribeSourceServersCommand";
import { DrsClient } from "../DrsClient";
import type { DrsPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeSourceServers: (
  config: DrsPaginationConfiguration,
  input: DescribeSourceServersCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeSourceServersCommandOutput, NonNullable<DescribeSourceServersCommandOutput["items"]>[number]> = createPaginator<
  DrsPaginationConfiguration,
  DescribeSourceServersCommandInput,
  DescribeSourceServersCommandOutput,
  NonNullable<DescribeSourceServersCommandOutput["items"]>[number]
>(DrsClient, DescribeSourceServersCommand, "nextToken", "nextToken", "maxResults", "items");
