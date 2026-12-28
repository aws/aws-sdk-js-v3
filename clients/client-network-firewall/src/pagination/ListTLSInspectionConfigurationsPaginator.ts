// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListTLSInspectionConfigurationsCommand,
  ListTLSInspectionConfigurationsCommandInput,
  ListTLSInspectionConfigurationsCommandOutput,
} from "../commands/ListTLSInspectionConfigurationsCommand";
import { NetworkFirewallClient } from "../NetworkFirewallClient";
import type { NetworkFirewallPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListTLSInspectionConfigurations: (
  config: NetworkFirewallPaginationConfiguration,
  input: ListTLSInspectionConfigurationsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListTLSInspectionConfigurationsCommandOutput, NonNullable<ListTLSInspectionConfigurationsCommandOutput["TLSInspectionConfigurations"]>[number]> = createPaginator<
  NetworkFirewallPaginationConfiguration,
  ListTLSInspectionConfigurationsCommandInput,
  ListTLSInspectionConfigurationsCommandOutput,
  NonNullable<ListTLSInspectionConfigurationsCommandOutput["TLSInspectionConfigurations"]>[number]
>(NetworkFirewallClient, ListTLSInspectionConfigurationsCommand, "NextToken", "NextToken", "MaxResults", "TLSInspectionConfigurations");
