// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  SearchTransitGatewayMulticastGroupsCommand,
  SearchTransitGatewayMulticastGroupsCommandInput,
  SearchTransitGatewayMulticastGroupsCommandOutput,
} from "../commands/SearchTransitGatewayMulticastGroupsCommand";
import { EC2Client } from "../EC2Client";
import type { EC2PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateSearchTransitGatewayMulticastGroups: (
  config: EC2PaginationConfiguration,
  input: SearchTransitGatewayMulticastGroupsCommandInput,
  ...rest: any[]
) => ItemsPaginator<SearchTransitGatewayMulticastGroupsCommandOutput, NonNullable<SearchTransitGatewayMulticastGroupsCommandOutput["MulticastGroups"]>[number]> = createPaginator<
  EC2PaginationConfiguration,
  SearchTransitGatewayMulticastGroupsCommandInput,
  SearchTransitGatewayMulticastGroupsCommandOutput,
  NonNullable<SearchTransitGatewayMulticastGroupsCommandOutput["MulticastGroups"]>[number]
>(EC2Client, SearchTransitGatewayMulticastGroupsCommand, "NextToken", "NextToken", "MaxResults", "MulticastGroups");
