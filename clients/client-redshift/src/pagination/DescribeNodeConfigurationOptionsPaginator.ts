// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeNodeConfigurationOptionsCommand,
  DescribeNodeConfigurationOptionsCommandInput,
  DescribeNodeConfigurationOptionsCommandOutput,
} from "../commands/DescribeNodeConfigurationOptionsCommand";
import { RedshiftClient } from "../RedshiftClient";
import type { RedshiftPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeNodeConfigurationOptions: (
  config: RedshiftPaginationConfiguration,
  input: DescribeNodeConfigurationOptionsCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeNodeConfigurationOptionsCommandOutput, NonNullable<DescribeNodeConfigurationOptionsCommandOutput["NodeConfigurationOptionList"]>[number]> = createPaginator<
  RedshiftPaginationConfiguration,
  DescribeNodeConfigurationOptionsCommandInput,
  DescribeNodeConfigurationOptionsCommandOutput,
  NonNullable<DescribeNodeConfigurationOptionsCommandOutput["NodeConfigurationOptionList"]>[number]
>(RedshiftClient, DescribeNodeConfigurationOptionsCommand, "Marker", "Marker", "MaxRecords", "NodeConfigurationOptionList");
