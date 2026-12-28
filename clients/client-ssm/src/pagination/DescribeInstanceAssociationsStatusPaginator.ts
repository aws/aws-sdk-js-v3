// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeInstanceAssociationsStatusCommand,
  DescribeInstanceAssociationsStatusCommandInput,
  DescribeInstanceAssociationsStatusCommandOutput,
} from "../commands/DescribeInstanceAssociationsStatusCommand";
import { SSMClient } from "../SSMClient";
import type { SSMPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeInstanceAssociationsStatus: (
  config: SSMPaginationConfiguration,
  input: DescribeInstanceAssociationsStatusCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeInstanceAssociationsStatusCommandOutput, NonNullable<DescribeInstanceAssociationsStatusCommandOutput["InstanceAssociationStatusInfos"]>[number]> = createPaginator<
  SSMPaginationConfiguration,
  DescribeInstanceAssociationsStatusCommandInput,
  DescribeInstanceAssociationsStatusCommandOutput,
  NonNullable<DescribeInstanceAssociationsStatusCommandOutput["InstanceAssociationStatusInfos"]>[number]
>(SSMClient, DescribeInstanceAssociationsStatusCommand, "NextToken", "NextToken", "MaxResults", "InstanceAssociationStatusInfos");
