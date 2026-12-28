// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeAggregateComplianceByConformancePacksCommand,
  DescribeAggregateComplianceByConformancePacksCommandInput,
  DescribeAggregateComplianceByConformancePacksCommandOutput,
} from "../commands/DescribeAggregateComplianceByConformancePacksCommand";
import { ConfigServiceClient } from "../ConfigServiceClient";
import type { ConfigServicePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeAggregateComplianceByConformancePacks: (
  config: ConfigServicePaginationConfiguration,
  input: DescribeAggregateComplianceByConformancePacksCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeAggregateComplianceByConformancePacksCommandOutput, NonNullable<DescribeAggregateComplianceByConformancePacksCommandOutput["AggregateComplianceByConformancePacks"]>[number]> = createPaginator<
  ConfigServicePaginationConfiguration,
  DescribeAggregateComplianceByConformancePacksCommandInput,
  DescribeAggregateComplianceByConformancePacksCommandOutput,
  NonNullable<DescribeAggregateComplianceByConformancePacksCommandOutput["AggregateComplianceByConformancePacks"]>[number]
>(ConfigServiceClient, DescribeAggregateComplianceByConformancePacksCommand, "NextToken", "NextToken", "Limit", "AggregateComplianceByConformancePacks");
