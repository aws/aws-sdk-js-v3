// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  GetComplianceDetailsByConfigRuleCommand,
  GetComplianceDetailsByConfigRuleCommandInput,
  GetComplianceDetailsByConfigRuleCommandOutput,
} from "../commands/GetComplianceDetailsByConfigRuleCommand";
import { ConfigServiceClient } from "../ConfigServiceClient";
import type { ConfigServicePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateGetComplianceDetailsByConfigRule: (
  config: ConfigServicePaginationConfiguration,
  input: GetComplianceDetailsByConfigRuleCommandInput,
  ...rest: any[]
) => ItemsPaginator<GetComplianceDetailsByConfigRuleCommandOutput, NonNullable<GetComplianceDetailsByConfigRuleCommandOutput["EvaluationResults"]>[number]> = createPaginator<
  ConfigServicePaginationConfiguration,
  GetComplianceDetailsByConfigRuleCommandInput,
  GetComplianceDetailsByConfigRuleCommandOutput,
  NonNullable<GetComplianceDetailsByConfigRuleCommandOutput["EvaluationResults"]>[number]
>(ConfigServiceClient, GetComplianceDetailsByConfigRuleCommand, "NextToken", "NextToken", "Limit", "EvaluationResults");
