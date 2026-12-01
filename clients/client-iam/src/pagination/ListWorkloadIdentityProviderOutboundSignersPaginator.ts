// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { Paginator } from "@smithy/types";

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
) => Paginator<ListWorkloadIdentityProviderOutboundSignersCommandOutput> = createPaginator<
  IAMPaginationConfiguration,
  ListWorkloadIdentityProviderOutboundSignersCommandInput,
  ListWorkloadIdentityProviderOutboundSignersCommandOutput
>(IAMClient, ListWorkloadIdentityProviderOutboundSignersCommand, "Marker", "Marker", "MaxItems");
