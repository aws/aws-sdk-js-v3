// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { ApplicationDiscoveryServiceClient } from "../ApplicationDiscoveryServiceClient";
import {
  DescribeAgentsCommand,
  DescribeAgentsCommandInput,
  DescribeAgentsCommandOutput,
} from "../commands/DescribeAgentsCommand";
import type { ApplicationDiscoveryServicePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeAgents: (
  config: ApplicationDiscoveryServicePaginationConfiguration,
  input: DescribeAgentsCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeAgentsCommandOutput, NonNullable<DescribeAgentsCommandOutput["agentsInfo"]>[number]> = createPaginator<
  ApplicationDiscoveryServicePaginationConfiguration,
  DescribeAgentsCommandInput,
  DescribeAgentsCommandOutput,
  NonNullable<DescribeAgentsCommandOutput["agentsInfo"]>[number]
>(ApplicationDiscoveryServiceClient, DescribeAgentsCommand, "nextToken", "nextToken", "maxResults", "agentsInfo");
