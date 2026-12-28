// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeEngineVersionsCommand,
  DescribeEngineVersionsCommandInput,
  DescribeEngineVersionsCommandOutput,
} from "../commands/DescribeEngineVersionsCommand";
import { MemoryDBClient } from "../MemoryDBClient";
import type { MemoryDBPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeEngineVersions: (
  config: MemoryDBPaginationConfiguration,
  input: DescribeEngineVersionsCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeEngineVersionsCommandOutput, NonNullable<DescribeEngineVersionsCommandOutput["EngineVersions"]>[number]> = createPaginator<
  MemoryDBPaginationConfiguration,
  DescribeEngineVersionsCommandInput,
  DescribeEngineVersionsCommandOutput,
  NonNullable<DescribeEngineVersionsCommandOutput["EngineVersions"]>[number]
>(MemoryDBClient, DescribeEngineVersionsCommand, "NextToken", "NextToken", "MaxResults", "EngineVersions");
