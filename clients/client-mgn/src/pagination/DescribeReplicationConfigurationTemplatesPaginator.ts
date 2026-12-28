// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeReplicationConfigurationTemplatesCommand,
  DescribeReplicationConfigurationTemplatesCommandInput,
  DescribeReplicationConfigurationTemplatesCommandOutput,
} from "../commands/DescribeReplicationConfigurationTemplatesCommand";
import { MgnClient } from "../MgnClient";
import type { MgnPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeReplicationConfigurationTemplates: (
  config: MgnPaginationConfiguration,
  input: DescribeReplicationConfigurationTemplatesCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeReplicationConfigurationTemplatesCommandOutput, NonNullable<DescribeReplicationConfigurationTemplatesCommandOutput["items"]>[number]> = createPaginator<
  MgnPaginationConfiguration,
  DescribeReplicationConfigurationTemplatesCommandInput,
  DescribeReplicationConfigurationTemplatesCommandOutput,
  NonNullable<DescribeReplicationConfigurationTemplatesCommandOutput["items"]>[number]
>(MgnClient, DescribeReplicationConfigurationTemplatesCommand, "nextToken", "nextToken", "maxResults", "items");
