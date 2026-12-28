// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeOrganizationConformancePackStatusesCommand,
  DescribeOrganizationConformancePackStatusesCommandInput,
  DescribeOrganizationConformancePackStatusesCommandOutput,
} from "../commands/DescribeOrganizationConformancePackStatusesCommand";
import { ConfigServiceClient } from "../ConfigServiceClient";
import type { ConfigServicePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeOrganizationConformancePackStatuses: (
  config: ConfigServicePaginationConfiguration,
  input: DescribeOrganizationConformancePackStatusesCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeOrganizationConformancePackStatusesCommandOutput, NonNullable<DescribeOrganizationConformancePackStatusesCommandOutput["OrganizationConformancePackStatuses"]>[number]> = createPaginator<
  ConfigServicePaginationConfiguration,
  DescribeOrganizationConformancePackStatusesCommandInput,
  DescribeOrganizationConformancePackStatusesCommandOutput,
  NonNullable<DescribeOrganizationConformancePackStatusesCommandOutput["OrganizationConformancePackStatuses"]>[number]
>(ConfigServiceClient, DescribeOrganizationConformancePackStatusesCommand, "NextToken", "NextToken", "Limit", "OrganizationConformancePackStatuses");
