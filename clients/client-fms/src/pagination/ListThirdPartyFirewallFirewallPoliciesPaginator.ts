// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListThirdPartyFirewallFirewallPoliciesCommand,
  ListThirdPartyFirewallFirewallPoliciesCommandInput,
  ListThirdPartyFirewallFirewallPoliciesCommandOutput,
} from "../commands/ListThirdPartyFirewallFirewallPoliciesCommand";
import { FMSClient } from "../FMSClient";
import type { FMSPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListThirdPartyFirewallFirewallPolicies: (
  config: FMSPaginationConfiguration,
  input: ListThirdPartyFirewallFirewallPoliciesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListThirdPartyFirewallFirewallPoliciesCommandOutput, NonNullable<ListThirdPartyFirewallFirewallPoliciesCommandOutput["ThirdPartyFirewallFirewallPolicies"]>[number]> = createPaginator<
  FMSPaginationConfiguration,
  ListThirdPartyFirewallFirewallPoliciesCommandInput,
  ListThirdPartyFirewallFirewallPoliciesCommandOutput,
  NonNullable<ListThirdPartyFirewallFirewallPoliciesCommandOutput["ThirdPartyFirewallFirewallPolicies"]>[number]
>(FMSClient, ListThirdPartyFirewallFirewallPoliciesCommand, "NextToken", "NextToken", "MaxResults", "ThirdPartyFirewallFirewallPolicies");
