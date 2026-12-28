// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeManagedPrefixListsCommand,
  DescribeManagedPrefixListsCommandInput,
  DescribeManagedPrefixListsCommandOutput,
} from "../commands/DescribeManagedPrefixListsCommand";
import { EC2Client } from "../EC2Client";
import type { EC2PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeManagedPrefixLists: (
  config: EC2PaginationConfiguration,
  input: DescribeManagedPrefixListsCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeManagedPrefixListsCommandOutput, NonNullable<DescribeManagedPrefixListsCommandOutput["PrefixLists"]>[number]> = createPaginator<
  EC2PaginationConfiguration,
  DescribeManagedPrefixListsCommandInput,
  DescribeManagedPrefixListsCommandOutput,
  NonNullable<DescribeManagedPrefixListsCommandOutput["PrefixLists"]>[number]
>(EC2Client, DescribeManagedPrefixListsCommand, "NextToken", "NextToken", "MaxResults", "PrefixLists");
