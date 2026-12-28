// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeAddressesCommand,
  DescribeAddressesCommandInput,
  DescribeAddressesCommandOutput,
} from "../commands/DescribeAddressesCommand";
import { SnowballClient } from "../SnowballClient";
import type { SnowballPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeAddresses: (
  config: SnowballPaginationConfiguration,
  input: DescribeAddressesCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeAddressesCommandOutput, NonNullable<DescribeAddressesCommandOutput["Addresses"]>[number]> = createPaginator<
  SnowballPaginationConfiguration,
  DescribeAddressesCommandInput,
  DescribeAddressesCommandOutput,
  NonNullable<DescribeAddressesCommandOutput["Addresses"]>[number]
>(SnowballClient, DescribeAddressesCommand, "NextToken", "NextToken", "MaxResults", "Addresses");
