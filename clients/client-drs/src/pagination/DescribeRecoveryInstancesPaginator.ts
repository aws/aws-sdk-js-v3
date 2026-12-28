// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeRecoveryInstancesCommand,
  DescribeRecoveryInstancesCommandInput,
  DescribeRecoveryInstancesCommandOutput,
} from "../commands/DescribeRecoveryInstancesCommand";
import { DrsClient } from "../DrsClient";
import type { DrsPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeRecoveryInstances: (
  config: DrsPaginationConfiguration,
  input: DescribeRecoveryInstancesCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeRecoveryInstancesCommandOutput, NonNullable<DescribeRecoveryInstancesCommandOutput["items"]>[number]> = createPaginator<
  DrsPaginationConfiguration,
  DescribeRecoveryInstancesCommandInput,
  DescribeRecoveryInstancesCommandOutput,
  NonNullable<DescribeRecoveryInstancesCommandOutput["items"]>[number]
>(DrsClient, DescribeRecoveryInstancesCommand, "nextToken", "nextToken", "maxResults", "items");
