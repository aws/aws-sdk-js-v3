// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListCentralizationRulesForOrganizationCommand,
  ListCentralizationRulesForOrganizationCommandInput,
  ListCentralizationRulesForOrganizationCommandOutput,
} from "../commands/ListCentralizationRulesForOrganizationCommand";
import { ObservabilityAdminClient } from "../ObservabilityAdminClient";
import type { ObservabilityAdminPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListCentralizationRulesForOrganization: (
  config: ObservabilityAdminPaginationConfiguration,
  input: ListCentralizationRulesForOrganizationCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListCentralizationRulesForOrganizationCommandOutput, NonNullable<ListCentralizationRulesForOrganizationCommandOutput["CentralizationRuleSummaries"]>[number]> = createPaginator<
  ObservabilityAdminPaginationConfiguration,
  ListCentralizationRulesForOrganizationCommandInput,
  ListCentralizationRulesForOrganizationCommandOutput,
  NonNullable<ListCentralizationRulesForOrganizationCommandOutput["CentralizationRuleSummaries"]>[number]
>(ObservabilityAdminClient, ListCentralizationRulesForOrganizationCommand, "NextToken", "NextToken", "MaxResults", "CentralizationRuleSummaries");
