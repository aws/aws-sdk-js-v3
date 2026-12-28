// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListTelemetryRulesCommand,
  ListTelemetryRulesCommandInput,
  ListTelemetryRulesCommandOutput,
} from "../commands/ListTelemetryRulesCommand";
import { ObservabilityAdminClient } from "../ObservabilityAdminClient";
import type { ObservabilityAdminPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListTelemetryRules: (
  config: ObservabilityAdminPaginationConfiguration,
  input: ListTelemetryRulesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListTelemetryRulesCommandOutput, NonNullable<ListTelemetryRulesCommandOutput["TelemetryRuleSummaries"]>[number]> = createPaginator<
  ObservabilityAdminPaginationConfiguration,
  ListTelemetryRulesCommandInput,
  ListTelemetryRulesCommandOutput,
  NonNullable<ListTelemetryRulesCommandOutput["TelemetryRuleSummaries"]>[number]
>(ObservabilityAdminClient, ListTelemetryRulesCommand, "NextToken", "NextToken", "MaxResults", "TelemetryRuleSummaries");
