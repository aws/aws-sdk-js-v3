// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListWorkloadIdentityProviderOutboundSignersCommand,
  ListWorkloadIdentityProviderOutboundSignersCommandInput,
  ListWorkloadIdentityProviderOutboundSignersCommandOutput,
} from "../commands/ListWorkloadIdentityProviderOutboundSignersCommand";
import { IAMClient } from "../IAMClient";
import type { IAMPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListWorkloadIdentityProviderOutboundSigners: (
  config: IAMPaginationConfiguration,
  input: ListWorkloadIdentityProviderOutboundSignersCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListWorkloadIdentityProviderOutboundSignersCommandOutput, NonNullable<ListWorkloadIdentityProviderOutboundSignersCommandOutput["OutboundSigners"]>[number]> = createPaginator<
  IAMPaginationConfiguration,
  ListWorkloadIdentityProviderOutboundSignersCommandInput,
  ListWorkloadIdentityProviderOutboundSignersCommandOutput,
  NonNullable<ListWorkloadIdentityProviderOutboundSignersCommandOutput["OutboundSigners"]>[number]
>(IAMClient, ListWorkloadIdentityProviderOutboundSignersCommand, "Marker", "Marker", "MaxItems", "OutboundSigners");
