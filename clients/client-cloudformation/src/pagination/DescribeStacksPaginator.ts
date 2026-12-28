// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { CloudFormationClient } from "../CloudFormationClient";
import {
  DescribeStacksCommand,
  DescribeStacksCommandInput,
  DescribeStacksCommandOutput,
} from "../commands/DescribeStacksCommand";
import type { CloudFormationPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeStacks: (
  config: CloudFormationPaginationConfiguration,
  input: DescribeStacksCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeStacksCommandOutput, NonNullable<DescribeStacksCommandOutput["Stacks"]>[number]> = createPaginator<
  CloudFormationPaginationConfiguration,
  DescribeStacksCommandInput,
  DescribeStacksCommandOutput,
  NonNullable<DescribeStacksCommandOutput["Stacks"]>[number]
>(CloudFormationClient, DescribeStacksCommand, "NextToken", "NextToken", "", "Stacks");
