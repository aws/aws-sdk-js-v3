// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeVolumesCommand,
  DescribeVolumesCommandInput,
  DescribeVolumesCommandOutput,
} from "../commands/DescribeVolumesCommand";
import { FSxClient } from "../FSxClient";
import type { FSxPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeVolumes: (
  config: FSxPaginationConfiguration,
  input: DescribeVolumesCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeVolumesCommandOutput, NonNullable<DescribeVolumesCommandOutput["Volumes"]>[number]> = createPaginator<
  FSxPaginationConfiguration,
  DescribeVolumesCommandInput,
  DescribeVolumesCommandOutput,
  NonNullable<DescribeVolumesCommandOutput["Volumes"]>[number]
>(FSxClient, DescribeVolumesCommand, "NextToken", "NextToken", "MaxResults", "Volumes");
