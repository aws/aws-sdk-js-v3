// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeDBEngineVersionsCommand,
  DescribeDBEngineVersionsCommandInput,
  DescribeDBEngineVersionsCommandOutput,
} from "../commands/DescribeDBEngineVersionsCommand";
import { NeptuneClient } from "../NeptuneClient";
import type { NeptunePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeDBEngineVersions: (
  config: NeptunePaginationConfiguration,
  input: DescribeDBEngineVersionsCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeDBEngineVersionsCommandOutput, NonNullable<DescribeDBEngineVersionsCommandOutput["DBEngineVersions"]>[number]> = createPaginator<
  NeptunePaginationConfiguration,
  DescribeDBEngineVersionsCommandInput,
  DescribeDBEngineVersionsCommandOutput,
  NonNullable<DescribeDBEngineVersionsCommandOutput["DBEngineVersions"]>[number]
>(NeptuneClient, DescribeDBEngineVersionsCommand, "Marker", "Marker", "MaxRecords", "DBEngineVersions");
