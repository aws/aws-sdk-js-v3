// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeSharedResourcesCommand,
  DescribeSharedResourcesCommandInput,
  DescribeSharedResourcesCommandOutput,
} from "../commands/DescribeSharedResourcesCommand";
import { MqClient } from "../MqClient";
import type { MqPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeSharedResources: (
  config: MqPaginationConfiguration,
  input: DescribeSharedResourcesCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeSharedResourcesCommandOutput, NonNullable<DescribeSharedResourcesCommandOutput["SharedResources"]>[number]> = createPaginator<
  MqPaginationConfiguration,
  DescribeSharedResourcesCommandInput,
  DescribeSharedResourcesCommandOutput,
  NonNullable<DescribeSharedResourcesCommandOutput["SharedResources"]>[number]
>(MqClient, DescribeSharedResourcesCommand, "NextToken", "NextToken", "MaxResults", "SharedResources");
