// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeOptionGroupOptionsCommand,
  DescribeOptionGroupOptionsCommandInput,
  DescribeOptionGroupOptionsCommandOutput,
} from "../commands/DescribeOptionGroupOptionsCommand";
import { RDSClient } from "../RDSClient";
import type { RDSPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeOptionGroupOptions: (
  config: RDSPaginationConfiguration,
  input: DescribeOptionGroupOptionsCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeOptionGroupOptionsCommandOutput, NonNullable<DescribeOptionGroupOptionsCommandOutput["OptionGroupOptions"]>[number]> = createPaginator<
  RDSPaginationConfiguration,
  DescribeOptionGroupOptionsCommandInput,
  DescribeOptionGroupOptionsCommandOutput,
  NonNullable<DescribeOptionGroupOptionsCommandOutput["OptionGroupOptions"]>[number]
>(RDSClient, DescribeOptionGroupOptionsCommand, "Marker", "Marker", "MaxRecords", "OptionGroupOptions");
