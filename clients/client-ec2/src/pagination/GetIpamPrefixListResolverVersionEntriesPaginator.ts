// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  GetIpamPrefixListResolverVersionEntriesCommand,
  GetIpamPrefixListResolverVersionEntriesCommandInput,
  GetIpamPrefixListResolverVersionEntriesCommandOutput,
} from "../commands/GetIpamPrefixListResolverVersionEntriesCommand";
import { EC2Client } from "../EC2Client";
import type { EC2PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateGetIpamPrefixListResolverVersionEntries: (
  config: EC2PaginationConfiguration,
  input: GetIpamPrefixListResolverVersionEntriesCommandInput,
  ...rest: any[]
) => ItemsPaginator<GetIpamPrefixListResolverVersionEntriesCommandOutput, NonNullable<GetIpamPrefixListResolverVersionEntriesCommandOutput["Entries"]>[number]> = createPaginator<
  EC2PaginationConfiguration,
  GetIpamPrefixListResolverVersionEntriesCommandInput,
  GetIpamPrefixListResolverVersionEntriesCommandOutput,
  NonNullable<GetIpamPrefixListResolverVersionEntriesCommandOutput["Entries"]>[number]
>(EC2Client, GetIpamPrefixListResolverVersionEntriesCommand, "NextToken", "NextToken", "MaxResults", "Entries");
