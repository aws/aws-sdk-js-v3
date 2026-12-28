// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeDBEngineVersionsCommand,
  DescribeDBEngineVersionsCommandInput,
  DescribeDBEngineVersionsCommandOutput,
} from "../commands/DescribeDBEngineVersionsCommand";
import { DocDBClient } from "../DocDBClient";
import type { DocDBPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeDBEngineVersions: (
  config: DocDBPaginationConfiguration,
  input: DescribeDBEngineVersionsCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeDBEngineVersionsCommandOutput, NonNullable<DescribeDBEngineVersionsCommandOutput["DBEngineVersions"]>[number]> = createPaginator<
  DocDBPaginationConfiguration,
  DescribeDBEngineVersionsCommandInput,
  DescribeDBEngineVersionsCommandOutput,
  NonNullable<DescribeDBEngineVersionsCommandOutput["DBEngineVersions"]>[number]
>(DocDBClient, DescribeDBEngineVersionsCommand, "Marker", "Marker", "MaxRecords", "DBEngineVersions");
