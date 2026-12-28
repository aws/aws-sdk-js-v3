// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListConfigurationPolicyAssociationsCommand,
  ListConfigurationPolicyAssociationsCommandInput,
  ListConfigurationPolicyAssociationsCommandOutput,
} from "../commands/ListConfigurationPolicyAssociationsCommand";
import { SecurityHubClient } from "../SecurityHubClient";
import type { SecurityHubPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListConfigurationPolicyAssociations: (
  config: SecurityHubPaginationConfiguration,
  input: ListConfigurationPolicyAssociationsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListConfigurationPolicyAssociationsCommandOutput, NonNullable<ListConfigurationPolicyAssociationsCommandOutput["ConfigurationPolicyAssociationSummaries"]>[number]> = createPaginator<
  SecurityHubPaginationConfiguration,
  ListConfigurationPolicyAssociationsCommandInput,
  ListConfigurationPolicyAssociationsCommandOutput,
  NonNullable<ListConfigurationPolicyAssociationsCommandOutput["ConfigurationPolicyAssociationSummaries"]>[number]
>(SecurityHubClient, ListConfigurationPolicyAssociationsCommand, "NextToken", "NextToken", "MaxResults", "ConfigurationPolicyAssociationSummaries");
