// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeDBParametersCommand,
  DescribeDBParametersCommandInput,
  DescribeDBParametersCommandOutput,
} from "../commands/DescribeDBParametersCommand";
import { RDSClient } from "../RDSClient";
import type { RDSPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeDBParameters: (
  config: RDSPaginationConfiguration,
  input: DescribeDBParametersCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeDBParametersCommandOutput, NonNullable<DescribeDBParametersCommandOutput["Parameters"]>[number]> = createPaginator<
  RDSPaginationConfiguration,
  DescribeDBParametersCommandInput,
  DescribeDBParametersCommandOutput,
  NonNullable<DescribeDBParametersCommandOutput["Parameters"]>[number]
>(RDSClient, DescribeDBParametersCommand, "Marker", "Marker", "MaxRecords", "Parameters");
