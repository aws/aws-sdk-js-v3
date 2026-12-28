// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeComplianceByConfigRuleCommand,
  DescribeComplianceByConfigRuleCommandInput,
  DescribeComplianceByConfigRuleCommandOutput,
} from "../commands/DescribeComplianceByConfigRuleCommand";
import { ConfigServiceClient } from "../ConfigServiceClient";
import type { ConfigServicePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeComplianceByConfigRule: (
  config: ConfigServicePaginationConfiguration,
  input: DescribeComplianceByConfigRuleCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeComplianceByConfigRuleCommandOutput, NonNullable<DescribeComplianceByConfigRuleCommandOutput["ComplianceByConfigRules"]>[number]> = createPaginator<
  ConfigServicePaginationConfiguration,
  DescribeComplianceByConfigRuleCommandInput,
  DescribeComplianceByConfigRuleCommandOutput,
  NonNullable<DescribeComplianceByConfigRuleCommandOutput["ComplianceByConfigRules"]>[number]
>(ConfigServiceClient, DescribeComplianceByConfigRuleCommand, "NextToken", "NextToken", "", "ComplianceByConfigRules");
