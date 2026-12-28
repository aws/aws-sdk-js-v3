// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeAssociationExecutionTargetsCommand,
  DescribeAssociationExecutionTargetsCommandInput,
  DescribeAssociationExecutionTargetsCommandOutput,
} from "../commands/DescribeAssociationExecutionTargetsCommand";
import { SSMClient } from "../SSMClient";
import type { SSMPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeAssociationExecutionTargets: (
  config: SSMPaginationConfiguration,
  input: DescribeAssociationExecutionTargetsCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeAssociationExecutionTargetsCommandOutput, NonNullable<DescribeAssociationExecutionTargetsCommandOutput["AssociationExecutionTargets"]>[number]> = createPaginator<
  SSMPaginationConfiguration,
  DescribeAssociationExecutionTargetsCommandInput,
  DescribeAssociationExecutionTargetsCommandOutput,
  NonNullable<DescribeAssociationExecutionTargetsCommandOutput["AssociationExecutionTargets"]>[number]
>(SSMClient, DescribeAssociationExecutionTargetsCommand, "NextToken", "NextToken", "MaxResults", "AssociationExecutionTargets");
