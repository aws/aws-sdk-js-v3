// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  GetAggregateComplianceDetailsByConfigRuleCommand,
  GetAggregateComplianceDetailsByConfigRuleCommandInput,
  GetAggregateComplianceDetailsByConfigRuleCommandOutput,
} from "../commands/GetAggregateComplianceDetailsByConfigRuleCommand";
import { ConfigServiceClient } from "../ConfigServiceClient";
import type { ConfigServicePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateGetAggregateComplianceDetailsByConfigRule: (
  config: ConfigServicePaginationConfiguration,
  input: GetAggregateComplianceDetailsByConfigRuleCommandInput,
  ...rest: any[]
) => ItemsPaginator<GetAggregateComplianceDetailsByConfigRuleCommandOutput, NonNullable<GetAggregateComplianceDetailsByConfigRuleCommandOutput["AggregateEvaluationResults"]>[number]> = createPaginator<
  ConfigServicePaginationConfiguration,
  GetAggregateComplianceDetailsByConfigRuleCommandInput,
  GetAggregateComplianceDetailsByConfigRuleCommandOutput,
  NonNullable<GetAggregateComplianceDetailsByConfigRuleCommandOutput["AggregateEvaluationResults"]>[number]
>(ConfigServiceClient, GetAggregateComplianceDetailsByConfigRuleCommand, "NextToken", "NextToken", "Limit", "AggregateEvaluationResults");
