// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListConfigurationPoliciesCommand,
  ListConfigurationPoliciesCommandInput,
  ListConfigurationPoliciesCommandOutput,
} from "../commands/ListConfigurationPoliciesCommand";
import { SecurityHubClient } from "../SecurityHubClient";
import type { SecurityHubPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListConfigurationPolicies: (
  config: SecurityHubPaginationConfiguration,
  input: ListConfigurationPoliciesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListConfigurationPoliciesCommandOutput, NonNullable<ListConfigurationPoliciesCommandOutput["ConfigurationPolicySummaries"]>[number]> = createPaginator<
  SecurityHubPaginationConfiguration,
  ListConfigurationPoliciesCommandInput,
  ListConfigurationPoliciesCommandOutput,
  NonNullable<ListConfigurationPoliciesCommandOutput["ConfigurationPolicySummaries"]>[number]
>(SecurityHubClient, ListConfigurationPoliciesCommand, "NextToken", "NextToken", "MaxResults", "ConfigurationPolicySummaries");
