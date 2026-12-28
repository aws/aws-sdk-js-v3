// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListCustomDetectionRuleOrgConfigurationsCommand,
  ListCustomDetectionRuleOrgConfigurationsCommandInput,
  ListCustomDetectionRuleOrgConfigurationsCommandOutput,
} from "../commands/ListCustomDetectionRuleOrgConfigurationsCommand";
import { GuardDutyClient } from "../GuardDutyClient";
import type { GuardDutyPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListCustomDetectionRuleOrgConfigurations: (
  config: GuardDutyPaginationConfiguration,
  input: ListCustomDetectionRuleOrgConfigurationsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListCustomDetectionRuleOrgConfigurationsCommandOutput, NonNullable<ListCustomDetectionRuleOrgConfigurationsCommandOutput["Configurations"]>[number]> = createPaginator<
  GuardDutyPaginationConfiguration,
  ListCustomDetectionRuleOrgConfigurationsCommandInput,
  ListCustomDetectionRuleOrgConfigurationsCommandOutput,
  NonNullable<ListCustomDetectionRuleOrgConfigurationsCommandOutput["Configurations"]>[number]
>(GuardDutyClient, ListCustomDetectionRuleOrgConfigurationsCommand, "NextToken", "NextToken", "MaxResults", "Configurations");
