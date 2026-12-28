// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeOrganizationConfigRuleStatusesCommand,
  DescribeOrganizationConfigRuleStatusesCommandInput,
  DescribeOrganizationConfigRuleStatusesCommandOutput,
} from "../commands/DescribeOrganizationConfigRuleStatusesCommand";
import { ConfigServiceClient } from "../ConfigServiceClient";
import type { ConfigServicePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeOrganizationConfigRuleStatuses: (
  config: ConfigServicePaginationConfiguration,
  input: DescribeOrganizationConfigRuleStatusesCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeOrganizationConfigRuleStatusesCommandOutput, NonNullable<DescribeOrganizationConfigRuleStatusesCommandOutput["OrganizationConfigRuleStatuses"]>[number]> = createPaginator<
  ConfigServicePaginationConfiguration,
  DescribeOrganizationConfigRuleStatusesCommandInput,
  DescribeOrganizationConfigRuleStatusesCommandOutput,
  NonNullable<DescribeOrganizationConfigRuleStatusesCommandOutput["OrganizationConfigRuleStatuses"]>[number]
>(ConfigServiceClient, DescribeOrganizationConfigRuleStatusesCommand, "NextToken", "NextToken", "Limit", "OrganizationConfigRuleStatuses");
