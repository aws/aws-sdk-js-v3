// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeOrganizationConformancePacksCommand,
  DescribeOrganizationConformancePacksCommandInput,
  DescribeOrganizationConformancePacksCommandOutput,
} from "../commands/DescribeOrganizationConformancePacksCommand";
import { ConfigServiceClient } from "../ConfigServiceClient";
import type { ConfigServicePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeOrganizationConformancePacks: (
  config: ConfigServicePaginationConfiguration,
  input: DescribeOrganizationConformancePacksCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeOrganizationConformancePacksCommandOutput, NonNullable<DescribeOrganizationConformancePacksCommandOutput["OrganizationConformancePacks"]>[number]> = createPaginator<
  ConfigServicePaginationConfiguration,
  DescribeOrganizationConformancePacksCommandInput,
  DescribeOrganizationConformancePacksCommandOutput,
  NonNullable<DescribeOrganizationConformancePacksCommandOutput["OrganizationConformancePacks"]>[number]
>(ConfigServiceClient, DescribeOrganizationConformancePacksCommand, "NextToken", "NextToken", "Limit", "OrganizationConformancePacks");
