// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeSecondaryInterfacesCommand,
  DescribeSecondaryInterfacesCommandInput,
  DescribeSecondaryInterfacesCommandOutput,
} from "../commands/DescribeSecondaryInterfacesCommand";
import { EC2Client } from "../EC2Client";
import type { EC2PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeSecondaryInterfaces: (
  config: EC2PaginationConfiguration,
  input: DescribeSecondaryInterfacesCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeSecondaryInterfacesCommandOutput, NonNullable<DescribeSecondaryInterfacesCommandOutput["SecondaryInterfaces"]>[number]> = createPaginator<
  EC2PaginationConfiguration,
  DescribeSecondaryInterfacesCommandInput,
  DescribeSecondaryInterfacesCommandOutput,
  NonNullable<DescribeSecondaryInterfacesCommandOutput["SecondaryInterfaces"]>[number]
>(EC2Client, DescribeSecondaryInterfacesCommand, "NextToken", "NextToken", "MaxResults", "SecondaryInterfaces");
