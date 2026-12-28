// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeAssociationExecutionsCommand,
  DescribeAssociationExecutionsCommandInput,
  DescribeAssociationExecutionsCommandOutput,
} from "../commands/DescribeAssociationExecutionsCommand";
import { SSMClient } from "../SSMClient";
import type { SSMPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeAssociationExecutions: (
  config: SSMPaginationConfiguration,
  input: DescribeAssociationExecutionsCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeAssociationExecutionsCommandOutput, NonNullable<DescribeAssociationExecutionsCommandOutput["AssociationExecutions"]>[number]> = createPaginator<
  SSMPaginationConfiguration,
  DescribeAssociationExecutionsCommandInput,
  DescribeAssociationExecutionsCommandOutput,
  NonNullable<DescribeAssociationExecutionsCommandOutput["AssociationExecutions"]>[number]
>(SSMClient, DescribeAssociationExecutionsCommand, "NextToken", "NextToken", "MaxResults", "AssociationExecutions");
