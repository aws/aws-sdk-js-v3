// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeReplicationConfigurationTemplatesCommand,
  DescribeReplicationConfigurationTemplatesCommandInput,
  DescribeReplicationConfigurationTemplatesCommandOutput,
} from "../commands/DescribeReplicationConfigurationTemplatesCommand";
import { DrsClient } from "../DrsClient";
import type { DrsPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeReplicationConfigurationTemplates: (
  config: DrsPaginationConfiguration,
  input: DescribeReplicationConfigurationTemplatesCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeReplicationConfigurationTemplatesCommandOutput, NonNullable<DescribeReplicationConfigurationTemplatesCommandOutput["items"]>[number]> = createPaginator<
  DrsPaginationConfiguration,
  DescribeReplicationConfigurationTemplatesCommandInput,
  DescribeReplicationConfigurationTemplatesCommandOutput,
  NonNullable<DescribeReplicationConfigurationTemplatesCommandOutput["items"]>[number]
>(DrsClient, DescribeReplicationConfigurationTemplatesCommand, "nextToken", "nextToken", "maxResults", "items");
