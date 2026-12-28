// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeDBEngineVersionsCommand,
  DescribeDBEngineVersionsCommandInput,
  DescribeDBEngineVersionsCommandOutput,
} from "../commands/DescribeDBEngineVersionsCommand";
import { RDSClient } from "../RDSClient";
import type { RDSPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeDBEngineVersions: (
  config: RDSPaginationConfiguration,
  input: DescribeDBEngineVersionsCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeDBEngineVersionsCommandOutput, NonNullable<DescribeDBEngineVersionsCommandOutput["DBEngineVersions"]>[number]> = createPaginator<
  RDSPaginationConfiguration,
  DescribeDBEngineVersionsCommandInput,
  DescribeDBEngineVersionsCommandOutput,
  NonNullable<DescribeDBEngineVersionsCommandOutput["DBEngineVersions"]>[number]
>(RDSClient, DescribeDBEngineVersionsCommand, "Marker", "Marker", "MaxRecords", "DBEngineVersions");
