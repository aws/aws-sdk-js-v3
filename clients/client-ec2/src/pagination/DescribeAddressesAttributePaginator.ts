// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeAddressesAttributeCommand,
  DescribeAddressesAttributeCommandInput,
  DescribeAddressesAttributeCommandOutput,
} from "../commands/DescribeAddressesAttributeCommand";
import { EC2Client } from "../EC2Client";
import type { EC2PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeAddressesAttribute: (
  config: EC2PaginationConfiguration,
  input: DescribeAddressesAttributeCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeAddressesAttributeCommandOutput, NonNullable<DescribeAddressesAttributeCommandOutput["Addresses"]>[number]> = createPaginator<
  EC2PaginationConfiguration,
  DescribeAddressesAttributeCommandInput,
  DescribeAddressesAttributeCommandOutput,
  NonNullable<DescribeAddressesAttributeCommandOutput["Addresses"]>[number]
>(EC2Client, DescribeAddressesAttributeCommand, "NextToken", "NextToken", "MaxResults", "Addresses");
