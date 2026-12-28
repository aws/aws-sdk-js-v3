// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeDBParametersCommand,
  DescribeDBParametersCommandInput,
  DescribeDBParametersCommandOutput,
} from "../commands/DescribeDBParametersCommand";
import { NeptuneClient } from "../NeptuneClient";
import type { NeptunePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeDBParameters: (
  config: NeptunePaginationConfiguration,
  input: DescribeDBParametersCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeDBParametersCommandOutput, NonNullable<DescribeDBParametersCommandOutput["Parameters"]>[number]> = createPaginator<
  NeptunePaginationConfiguration,
  DescribeDBParametersCommandInput,
  DescribeDBParametersCommandOutput,
  NonNullable<DescribeDBParametersCommandOutput["Parameters"]>[number]
>(NeptuneClient, DescribeDBParametersCommand, "Marker", "Marker", "MaxRecords", "Parameters");
