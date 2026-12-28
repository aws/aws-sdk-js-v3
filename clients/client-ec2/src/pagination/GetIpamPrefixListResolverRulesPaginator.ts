// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  GetIpamPrefixListResolverRulesCommand,
  GetIpamPrefixListResolverRulesCommandInput,
  GetIpamPrefixListResolverRulesCommandOutput,
} from "../commands/GetIpamPrefixListResolverRulesCommand";
import { EC2Client } from "../EC2Client";
import type { EC2PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateGetIpamPrefixListResolverRules: (
  config: EC2PaginationConfiguration,
  input: GetIpamPrefixListResolverRulesCommandInput,
  ...rest: any[]
) => ItemsPaginator<GetIpamPrefixListResolverRulesCommandOutput, NonNullable<GetIpamPrefixListResolverRulesCommandOutput["Rules"]>[number]> = createPaginator<
  EC2PaginationConfiguration,
  GetIpamPrefixListResolverRulesCommandInput,
  GetIpamPrefixListResolverRulesCommandOutput,
  NonNullable<GetIpamPrefixListResolverRulesCommandOutput["Rules"]>[number]
>(EC2Client, GetIpamPrefixListResolverRulesCommand, "NextToken", "NextToken", "MaxResults", "Rules");
