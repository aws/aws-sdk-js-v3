// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeConformancePackComplianceCommand,
  DescribeConformancePackComplianceCommandInput,
  DescribeConformancePackComplianceCommandOutput,
} from "../commands/DescribeConformancePackComplianceCommand";
import { ConfigServiceClient } from "../ConfigServiceClient";
import type { ConfigServicePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeConformancePackCompliance: (
  config: ConfigServicePaginationConfiguration,
  input: DescribeConformancePackComplianceCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeConformancePackComplianceCommandOutput, NonNullable<DescribeConformancePackComplianceCommandOutput["ConformancePackRuleComplianceList"]>[number]> = createPaginator<
  ConfigServicePaginationConfiguration,
  DescribeConformancePackComplianceCommandInput,
  DescribeConformancePackComplianceCommandOutput,
  NonNullable<DescribeConformancePackComplianceCommandOutput["ConformancePackRuleComplianceList"]>[number]
>(ConfigServiceClient, DescribeConformancePackComplianceCommand, "NextToken", "NextToken", "Limit", "ConformancePackRuleComplianceList");
