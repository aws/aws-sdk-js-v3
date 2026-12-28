// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeClientVpnAuthorizationRulesCommand,
  DescribeClientVpnAuthorizationRulesCommandInput,
  DescribeClientVpnAuthorizationRulesCommandOutput,
} from "../commands/DescribeClientVpnAuthorizationRulesCommand";
import { EC2Client } from "../EC2Client";
import type { EC2PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeClientVpnAuthorizationRules: (
  config: EC2PaginationConfiguration,
  input: DescribeClientVpnAuthorizationRulesCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeClientVpnAuthorizationRulesCommandOutput, NonNullable<DescribeClientVpnAuthorizationRulesCommandOutput["AuthorizationRules"]>[number]> = createPaginator<
  EC2PaginationConfiguration,
  DescribeClientVpnAuthorizationRulesCommandInput,
  DescribeClientVpnAuthorizationRulesCommandOutput,
  NonNullable<DescribeClientVpnAuthorizationRulesCommandOutput["AuthorizationRules"]>[number]
>(EC2Client, DescribeClientVpnAuthorizationRulesCommand, "NextToken", "NextToken", "MaxResults", "AuthorizationRules");
