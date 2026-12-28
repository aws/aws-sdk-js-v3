// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeDefaultClusterParametersCommand,
  DescribeDefaultClusterParametersCommandInput,
  DescribeDefaultClusterParametersCommandOutput,
} from "../commands/DescribeDefaultClusterParametersCommand";
import { RedshiftClient } from "../RedshiftClient";
import type { RedshiftPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeDefaultClusterParameters: (
  config: RedshiftPaginationConfiguration,
  input: DescribeDefaultClusterParametersCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeDefaultClusterParametersCommandOutput, NonNullable<NonNullable<DescribeDefaultClusterParametersCommandOutput["DefaultClusterParameters"]>["Parameters"]>[number]> = createPaginator<
  RedshiftPaginationConfiguration,
  DescribeDefaultClusterParametersCommandInput,
  DescribeDefaultClusterParametersCommandOutput,
  NonNullable<NonNullable<DescribeDefaultClusterParametersCommandOutput["DefaultClusterParameters"]>["Parameters"]>[number]
>(RedshiftClient, DescribeDefaultClusterParametersCommand, "Marker", "DefaultClusterParameters.Marker", "MaxRecords", "DefaultClusterParameters.Parameters");
