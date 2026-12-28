// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeDBClusterParametersCommand,
  DescribeDBClusterParametersCommandInput,
  DescribeDBClusterParametersCommandOutput,
} from "../commands/DescribeDBClusterParametersCommand";
import { RDSClient } from "../RDSClient";
import type { RDSPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeDBClusterParameters: (
  config: RDSPaginationConfiguration,
  input: DescribeDBClusterParametersCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeDBClusterParametersCommandOutput, NonNullable<DescribeDBClusterParametersCommandOutput["Parameters"]>[number]> = createPaginator<
  RDSPaginationConfiguration,
  DescribeDBClusterParametersCommandInput,
  DescribeDBClusterParametersCommandOutput,
  NonNullable<DescribeDBClusterParametersCommandOutput["Parameters"]>[number]
>(RDSClient, DescribeDBClusterParametersCommand, "Marker", "Marker", "MaxRecords", "Parameters");
