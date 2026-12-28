// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { ApplicationDiscoveryServiceClient } from "../ApplicationDiscoveryServiceClient";
import {
  DescribeTagsCommand,
  DescribeTagsCommandInput,
  DescribeTagsCommandOutput,
} from "../commands/DescribeTagsCommand";
import type { ApplicationDiscoveryServicePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeTags: (
  config: ApplicationDiscoveryServicePaginationConfiguration,
  input: DescribeTagsCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeTagsCommandOutput, NonNullable<DescribeTagsCommandOutput["tags"]>[number]> = createPaginator<
  ApplicationDiscoveryServicePaginationConfiguration,
  DescribeTagsCommandInput,
  DescribeTagsCommandOutput,
  NonNullable<DescribeTagsCommandOutput["tags"]>[number]
>(ApplicationDiscoveryServiceClient, DescribeTagsCommand, "nextToken", "nextToken", "maxResults", "tags");
