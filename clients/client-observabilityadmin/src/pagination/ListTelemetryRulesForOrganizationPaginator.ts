// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListTelemetryRulesForOrganizationCommand,
  ListTelemetryRulesForOrganizationCommandInput,
  ListTelemetryRulesForOrganizationCommandOutput,
} from "../commands/ListTelemetryRulesForOrganizationCommand";
import { ObservabilityAdminClient } from "../ObservabilityAdminClient";
import type { ObservabilityAdminPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListTelemetryRulesForOrganization: (
  config: ObservabilityAdminPaginationConfiguration,
  input: ListTelemetryRulesForOrganizationCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListTelemetryRulesForOrganizationCommandOutput, NonNullable<ListTelemetryRulesForOrganizationCommandOutput["TelemetryRuleSummaries"]>[number]> = createPaginator<
  ObservabilityAdminPaginationConfiguration,
  ListTelemetryRulesForOrganizationCommandInput,
  ListTelemetryRulesForOrganizationCommandOutput,
  NonNullable<ListTelemetryRulesForOrganizationCommandOutput["TelemetryRuleSummaries"]>[number]
>(ObservabilityAdminClient, ListTelemetryRulesForOrganizationCommand, "NextToken", "NextToken", "MaxResults", "TelemetryRuleSummaries");
