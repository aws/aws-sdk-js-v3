// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeSourceServersCommand,
  DescribeSourceServersCommandInput,
  DescribeSourceServersCommandOutput,
} from "../commands/DescribeSourceServersCommand";
import { MgnClient } from "../MgnClient";
import type { MgnPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeSourceServers: (
  config: MgnPaginationConfiguration,
  input: DescribeSourceServersCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeSourceServersCommandOutput, NonNullable<DescribeSourceServersCommandOutput["items"]>[number]> = createPaginator<
  MgnPaginationConfiguration,
  DescribeSourceServersCommandInput,
  DescribeSourceServersCommandOutput,
  NonNullable<DescribeSourceServersCommandOutput["items"]>[number]
>(MgnClient, DescribeSourceServersCommand, "nextToken", "nextToken", "maxResults", "items");
