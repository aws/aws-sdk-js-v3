// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeServerlessV2PlatformVersionsCommand,
  DescribeServerlessV2PlatformVersionsCommandInput,
  DescribeServerlessV2PlatformVersionsCommandOutput,
} from "../commands/DescribeServerlessV2PlatformVersionsCommand";
import { DocDBClient } from "../DocDBClient";
import type { DocDBPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeServerlessV2PlatformVersions: (
  config: DocDBPaginationConfiguration,
  input: DescribeServerlessV2PlatformVersionsCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeServerlessV2PlatformVersionsCommandOutput, NonNullable<DescribeServerlessV2PlatformVersionsCommandOutput["ServerlessV2PlatformVersions"]>[number]> = createPaginator<
  DocDBPaginationConfiguration,
  DescribeServerlessV2PlatformVersionsCommandInput,
  DescribeServerlessV2PlatformVersionsCommandOutput,
  NonNullable<DescribeServerlessV2PlatformVersionsCommandOutput["ServerlessV2PlatformVersions"]>[number]
>(DocDBClient, DescribeServerlessV2PlatformVersionsCommand, "Marker", "Marker", "MaxRecords", "ServerlessV2PlatformVersions");
