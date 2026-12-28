// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeDataGroupsCommand,
  DescribeDataGroupsCommandInput,
  DescribeDataGroupsCommandOutput,
} from "../commands/DescribeDataGroupsCommand";
import { RDSClient } from "../RDSClient";
import type { RDSPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeDataGroups: (
  config: RDSPaginationConfiguration,
  input: DescribeDataGroupsCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeDataGroupsCommandOutput, NonNullable<DescribeDataGroupsCommandOutput["DataGroups"]>[number]> = createPaginator<
  RDSPaginationConfiguration,
  DescribeDataGroupsCommandInput,
  DescribeDataGroupsCommandOutput,
  NonNullable<DescribeDataGroupsCommandOutput["DataGroups"]>[number]
>(RDSClient, DescribeDataGroupsCommand, "Marker", "Marker", "MaxRecords", "DataGroups");
