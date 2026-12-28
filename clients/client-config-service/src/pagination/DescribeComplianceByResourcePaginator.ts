// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeComplianceByResourceCommand,
  DescribeComplianceByResourceCommandInput,
  DescribeComplianceByResourceCommandOutput,
} from "../commands/DescribeComplianceByResourceCommand";
import { ConfigServiceClient } from "../ConfigServiceClient";
import type { ConfigServicePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeComplianceByResource: (
  config: ConfigServicePaginationConfiguration,
  input: DescribeComplianceByResourceCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeComplianceByResourceCommandOutput, NonNullable<DescribeComplianceByResourceCommandOutput["ComplianceByResources"]>[number]> = createPaginator<
  ConfigServicePaginationConfiguration,
  DescribeComplianceByResourceCommandInput,
  DescribeComplianceByResourceCommandOutput,
  NonNullable<DescribeComplianceByResourceCommandOutput["ComplianceByResources"]>[number]
>(ConfigServiceClient, DescribeComplianceByResourceCommand, "NextToken", "NextToken", "Limit", "ComplianceByResources");
