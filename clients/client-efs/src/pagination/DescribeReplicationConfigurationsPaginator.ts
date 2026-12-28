// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeReplicationConfigurationsCommand,
  DescribeReplicationConfigurationsCommandInput,
  DescribeReplicationConfigurationsCommandOutput,
} from "../commands/DescribeReplicationConfigurationsCommand";
import { EFSClient } from "../EFSClient";
import type { EFSPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeReplicationConfigurations: (
  config: EFSPaginationConfiguration,
  input: DescribeReplicationConfigurationsCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeReplicationConfigurationsCommandOutput, NonNullable<DescribeReplicationConfigurationsCommandOutput["Replications"]>[number]> = createPaginator<
  EFSPaginationConfiguration,
  DescribeReplicationConfigurationsCommandInput,
  DescribeReplicationConfigurationsCommandOutput,
  NonNullable<DescribeReplicationConfigurationsCommandOutput["Replications"]>[number]
>(EFSClient, DescribeReplicationConfigurationsCommand, "NextToken", "NextToken", "MaxResults", "Replications");
