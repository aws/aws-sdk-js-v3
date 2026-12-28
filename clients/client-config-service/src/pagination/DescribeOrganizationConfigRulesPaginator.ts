// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeOrganizationConfigRulesCommand,
  DescribeOrganizationConfigRulesCommandInput,
  DescribeOrganizationConfigRulesCommandOutput,
} from "../commands/DescribeOrganizationConfigRulesCommand";
import { ConfigServiceClient } from "../ConfigServiceClient";
import type { ConfigServicePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeOrganizationConfigRules: (
  config: ConfigServicePaginationConfiguration,
  input: DescribeOrganizationConfigRulesCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeOrganizationConfigRulesCommandOutput, NonNullable<DescribeOrganizationConfigRulesCommandOutput["OrganizationConfigRules"]>[number]> = createPaginator<
  ConfigServicePaginationConfiguration,
  DescribeOrganizationConfigRulesCommandInput,
  DescribeOrganizationConfigRulesCommandOutput,
  NonNullable<DescribeOrganizationConfigRulesCommandOutput["OrganizationConfigRules"]>[number]
>(ConfigServiceClient, DescribeOrganizationConfigRulesCommand, "NextToken", "NextToken", "Limit", "OrganizationConfigRules");
