// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribePrefixListsCommand,
  DescribePrefixListsCommandInput,
  DescribePrefixListsCommandOutput,
} from "../commands/DescribePrefixListsCommand";
import { EC2Client } from "../EC2Client";
import type { EC2PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribePrefixLists: (
  config: EC2PaginationConfiguration,
  input: DescribePrefixListsCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribePrefixListsCommandOutput, NonNullable<DescribePrefixListsCommandOutput["PrefixLists"]>[number]> = createPaginator<
  EC2PaginationConfiguration,
  DescribePrefixListsCommandInput,
  DescribePrefixListsCommandOutput,
  NonNullable<DescribePrefixListsCommandOutput["PrefixLists"]>[number]
>(EC2Client, DescribePrefixListsCommand, "NextToken", "NextToken", "MaxResults", "PrefixLists");
