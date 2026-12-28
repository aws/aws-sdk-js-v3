// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeProductsCommand,
  DescribeProductsCommandInput,
  DescribeProductsCommandOutput,
} from "../commands/DescribeProductsCommand";
import { SecurityHubClient } from "../SecurityHubClient";
import type { SecurityHubPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeProducts: (
  config: SecurityHubPaginationConfiguration,
  input: DescribeProductsCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeProductsCommandOutput, NonNullable<DescribeProductsCommandOutput["Products"]>[number]> = createPaginator<
  SecurityHubPaginationConfiguration,
  DescribeProductsCommandInput,
  DescribeProductsCommandOutput,
  NonNullable<DescribeProductsCommandOutput["Products"]>[number]
>(SecurityHubClient, DescribeProductsCommand, "NextToken", "NextToken", "MaxResults", "Products");
