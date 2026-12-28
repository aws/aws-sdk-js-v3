// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeSourceRegionsCommand,
  DescribeSourceRegionsCommandInput,
  DescribeSourceRegionsCommandOutput,
} from "../commands/DescribeSourceRegionsCommand";
import { RDSClient } from "../RDSClient";
import type { RDSPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeSourceRegions: (
  config: RDSPaginationConfiguration,
  input: DescribeSourceRegionsCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeSourceRegionsCommandOutput, NonNullable<DescribeSourceRegionsCommandOutput["SourceRegions"]>[number]> = createPaginator<
  RDSPaginationConfiguration,
  DescribeSourceRegionsCommandInput,
  DescribeSourceRegionsCommandOutput,
  NonNullable<DescribeSourceRegionsCommandOutput["SourceRegions"]>[number]
>(RDSClient, DescribeSourceRegionsCommand, "Marker", "Marker", "MaxRecords", "SourceRegions");
