// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListVpcEndpointAssociationsCommand,
  ListVpcEndpointAssociationsCommandInput,
  ListVpcEndpointAssociationsCommandOutput,
} from "../commands/ListVpcEndpointAssociationsCommand";
import { NetworkFirewallClient } from "../NetworkFirewallClient";
import type { NetworkFirewallPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListVpcEndpointAssociations: (
  config: NetworkFirewallPaginationConfiguration,
  input: ListVpcEndpointAssociationsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListVpcEndpointAssociationsCommandOutput, NonNullable<ListVpcEndpointAssociationsCommandOutput["VpcEndpointAssociations"]>[number]> = createPaginator<
  NetworkFirewallPaginationConfiguration,
  ListVpcEndpointAssociationsCommandInput,
  ListVpcEndpointAssociationsCommandOutput,
  NonNullable<ListVpcEndpointAssociationsCommandOutput["VpcEndpointAssociations"]>[number]
>(NetworkFirewallClient, ListVpcEndpointAssociationsCommand, "NextToken", "NextToken", "MaxResults", "VpcEndpointAssociations");
