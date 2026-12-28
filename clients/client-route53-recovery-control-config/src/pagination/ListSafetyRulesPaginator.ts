// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListSafetyRulesCommand,
  ListSafetyRulesCommandInput,
  ListSafetyRulesCommandOutput,
} from "../commands/ListSafetyRulesCommand";
import { Route53RecoveryControlConfigClient } from "../Route53RecoveryControlConfigClient";
import type { Route53RecoveryControlConfigPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListSafetyRules: (
  config: Route53RecoveryControlConfigPaginationConfiguration,
  input: ListSafetyRulesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListSafetyRulesCommandOutput, NonNullable<ListSafetyRulesCommandOutput["SafetyRules"]>[number]> = createPaginator<
  Route53RecoveryControlConfigPaginationConfiguration,
  ListSafetyRulesCommandInput,
  ListSafetyRulesCommandOutput,
  NonNullable<ListSafetyRulesCommandOutput["SafetyRules"]>[number]
>(Route53RecoveryControlConfigClient, ListSafetyRulesCommand, "NextToken", "NextToken", "MaxResults", "SafetyRules");
