// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  GetIpamPrefixListResolverVersionsCommand,
  GetIpamPrefixListResolverVersionsCommandInput,
  GetIpamPrefixListResolverVersionsCommandOutput,
} from "../commands/GetIpamPrefixListResolverVersionsCommand";
import { EC2Client } from "../EC2Client";
import type { EC2PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateGetIpamPrefixListResolverVersions: (
  config: EC2PaginationConfiguration,
  input: GetIpamPrefixListResolverVersionsCommandInput,
  ...rest: any[]
) => ItemsPaginator<GetIpamPrefixListResolverVersionsCommandOutput, NonNullable<GetIpamPrefixListResolverVersionsCommandOutput["IpamPrefixListResolverVersions"]>[number]> = createPaginator<
  EC2PaginationConfiguration,
  GetIpamPrefixListResolverVersionsCommandInput,
  GetIpamPrefixListResolverVersionsCommandOutput,
  NonNullable<GetIpamPrefixListResolverVersionsCommandOutput["IpamPrefixListResolverVersions"]>[number]
>(EC2Client, GetIpamPrefixListResolverVersionsCommand, "NextToken", "NextToken", "MaxResults", "IpamPrefixListResolverVersions");
