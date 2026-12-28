// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeDBMajorEngineVersionsCommand,
  DescribeDBMajorEngineVersionsCommandInput,
  DescribeDBMajorEngineVersionsCommandOutput,
} from "../commands/DescribeDBMajorEngineVersionsCommand";
import { RDSClient } from "../RDSClient";
import type { RDSPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeDBMajorEngineVersions: (
  config: RDSPaginationConfiguration,
  input: DescribeDBMajorEngineVersionsCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeDBMajorEngineVersionsCommandOutput, NonNullable<DescribeDBMajorEngineVersionsCommandOutput["DBMajorEngineVersions"]>[number]> = createPaginator<
  RDSPaginationConfiguration,
  DescribeDBMajorEngineVersionsCommandInput,
  DescribeDBMajorEngineVersionsCommandOutput,
  NonNullable<DescribeDBMajorEngineVersionsCommandOutput["DBMajorEngineVersions"]>[number]
>(RDSClient, DescribeDBMajorEngineVersionsCommand, "Marker", "Marker", "MaxRecords", "DBMajorEngineVersions");
