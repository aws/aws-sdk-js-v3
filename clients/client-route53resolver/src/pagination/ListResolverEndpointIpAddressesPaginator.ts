// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListResolverEndpointIpAddressesCommand,
  ListResolverEndpointIpAddressesCommandInput,
  ListResolverEndpointIpAddressesCommandOutput,
} from "../commands/ListResolverEndpointIpAddressesCommand";
import { Route53ResolverClient } from "../Route53ResolverClient";
import type { Route53ResolverPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListResolverEndpointIpAddresses: (
  config: Route53ResolverPaginationConfiguration,
  input: ListResolverEndpointIpAddressesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListResolverEndpointIpAddressesCommandOutput, NonNullable<ListResolverEndpointIpAddressesCommandOutput["IpAddresses"]>[number]> = createPaginator<
  Route53ResolverPaginationConfiguration,
  ListResolverEndpointIpAddressesCommandInput,
  ListResolverEndpointIpAddressesCommandOutput,
  NonNullable<ListResolverEndpointIpAddressesCommandOutput["IpAddresses"]>[number]
>(Route53ResolverClient, ListResolverEndpointIpAddressesCommand, "NextToken", "NextToken", "MaxResults", "IpAddresses");
