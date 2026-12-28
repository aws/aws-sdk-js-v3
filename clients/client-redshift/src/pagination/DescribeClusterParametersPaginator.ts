// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeClusterParametersCommand,
  DescribeClusterParametersCommandInput,
  DescribeClusterParametersCommandOutput,
} from "../commands/DescribeClusterParametersCommand";
import { RedshiftClient } from "../RedshiftClient";
import type { RedshiftPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeClusterParameters: (
  config: RedshiftPaginationConfiguration,
  input: DescribeClusterParametersCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeClusterParametersCommandOutput, NonNullable<DescribeClusterParametersCommandOutput["Parameters"]>[number]> = createPaginator<
  RedshiftPaginationConfiguration,
  DescribeClusterParametersCommandInput,
  DescribeClusterParametersCommandOutput,
  NonNullable<DescribeClusterParametersCommandOutput["Parameters"]>[number]
>(RedshiftClient, DescribeClusterParametersCommand, "Marker", "Marker", "MaxRecords", "Parameters");
