// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeIamInstanceProfileAssociationsCommand,
  DescribeIamInstanceProfileAssociationsCommandInput,
  DescribeIamInstanceProfileAssociationsCommandOutput,
} from "../commands/DescribeIamInstanceProfileAssociationsCommand";
import { EC2Client } from "../EC2Client";
import type { EC2PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeIamInstanceProfileAssociations: (
  config: EC2PaginationConfiguration,
  input: DescribeIamInstanceProfileAssociationsCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeIamInstanceProfileAssociationsCommandOutput, NonNullable<DescribeIamInstanceProfileAssociationsCommandOutput["IamInstanceProfileAssociations"]>[number]> = createPaginator<
  EC2PaginationConfiguration,
  DescribeIamInstanceProfileAssociationsCommandInput,
  DescribeIamInstanceProfileAssociationsCommandOutput,
  NonNullable<DescribeIamInstanceProfileAssociationsCommandOutput["IamInstanceProfileAssociations"]>[number]
>(EC2Client, DescribeIamInstanceProfileAssociationsCommand, "NextToken", "NextToken", "MaxResults", "IamInstanceProfileAssociations");
