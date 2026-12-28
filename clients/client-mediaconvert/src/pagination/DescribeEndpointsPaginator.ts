// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeEndpointsCommand,
  DescribeEndpointsCommandInput,
  DescribeEndpointsCommandOutput,
} from "../commands/DescribeEndpointsCommand";
import { MediaConvertClient } from "../MediaConvertClient";
import type { MediaConvertPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeEndpoints: (
  config: MediaConvertPaginationConfiguration,
  input: DescribeEndpointsCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeEndpointsCommandOutput, NonNullable<DescribeEndpointsCommandOutput["Endpoints"]>[number]> = createPaginator<
  MediaConvertPaginationConfiguration,
  DescribeEndpointsCommandInput,
  DescribeEndpointsCommandOutput,
  NonNullable<DescribeEndpointsCommandOutput["Endpoints"]>[number]
>(MediaConvertClient, DescribeEndpointsCommand, "NextToken", "NextToken", "MaxResults", "Endpoints");
