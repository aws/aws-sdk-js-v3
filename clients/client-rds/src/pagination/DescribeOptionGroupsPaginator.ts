// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeOptionGroupsCommand,
  DescribeOptionGroupsCommandInput,
  DescribeOptionGroupsCommandOutput,
} from "../commands/DescribeOptionGroupsCommand";
import { RDSClient } from "../RDSClient";
import type { RDSPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeOptionGroups: (
  config: RDSPaginationConfiguration,
  input: DescribeOptionGroupsCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeOptionGroupsCommandOutput, NonNullable<DescribeOptionGroupsCommandOutput["OptionGroupsList"]>[number]> = createPaginator<
  RDSPaginationConfiguration,
  DescribeOptionGroupsCommandInput,
  DescribeOptionGroupsCommandOutput,
  NonNullable<DescribeOptionGroupsCommandOutput["OptionGroupsList"]>[number]
>(RDSClient, DescribeOptionGroupsCommand, "Marker", "Marker", "MaxRecords", "OptionGroupsList");
