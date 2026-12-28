// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeConfigRuleEvaluationStatusCommand,
  DescribeConfigRuleEvaluationStatusCommandInput,
  DescribeConfigRuleEvaluationStatusCommandOutput,
} from "../commands/DescribeConfigRuleEvaluationStatusCommand";
import { ConfigServiceClient } from "../ConfigServiceClient";
import type { ConfigServicePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeConfigRuleEvaluationStatus: (
  config: ConfigServicePaginationConfiguration,
  input: DescribeConfigRuleEvaluationStatusCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeConfigRuleEvaluationStatusCommandOutput, NonNullable<DescribeConfigRuleEvaluationStatusCommandOutput["ConfigRulesEvaluationStatus"]>[number]> = createPaginator<
  ConfigServicePaginationConfiguration,
  DescribeConfigRuleEvaluationStatusCommandInput,
  DescribeConfigRuleEvaluationStatusCommandOutput,
  NonNullable<DescribeConfigRuleEvaluationStatusCommandOutput["ConfigRulesEvaluationStatus"]>[number]
>(ConfigServiceClient, DescribeConfigRuleEvaluationStatusCommand, "NextToken", "NextToken", "Limit", "ConfigRulesEvaluationStatus");
