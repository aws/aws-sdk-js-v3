// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeVcenterClientsCommand,
  DescribeVcenterClientsCommandInput,
  DescribeVcenterClientsCommandOutput,
} from "../commands/DescribeVcenterClientsCommand";
import { MgnClient } from "../MgnClient";
import type { MgnPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeVcenterClients: (
  config: MgnPaginationConfiguration,
  input: DescribeVcenterClientsCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeVcenterClientsCommandOutput, NonNullable<DescribeVcenterClientsCommandOutput["items"]>[number]> = createPaginator<
  MgnPaginationConfiguration,
  DescribeVcenterClientsCommandInput,
  DescribeVcenterClientsCommandOutput,
  NonNullable<DescribeVcenterClientsCommandOutput["items"]>[number]
>(MgnClient, DescribeVcenterClientsCommand, "nextToken", "nextToken", "maxResults", "items");
