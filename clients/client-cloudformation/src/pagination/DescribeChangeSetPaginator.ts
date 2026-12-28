// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { CloudFormationClient } from "../CloudFormationClient";
import {
  DescribeChangeSetCommand,
  DescribeChangeSetCommandInput,
  DescribeChangeSetCommandOutput,
} from "../commands/DescribeChangeSetCommand";
import type { CloudFormationPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeChangeSet: (
  config: CloudFormationPaginationConfiguration,
  input: DescribeChangeSetCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeChangeSetCommandOutput, NonNullable<DescribeChangeSetCommandOutput["Changes"]>[number]> = createPaginator<
  CloudFormationPaginationConfiguration,
  DescribeChangeSetCommandInput,
  DescribeChangeSetCommandOutput,
  NonNullable<DescribeChangeSetCommandOutput["Changes"]>[number]
>(CloudFormationClient, DescribeChangeSetCommand, "NextToken", "NextToken", "", "Changes");
