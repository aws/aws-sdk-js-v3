// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  GetManagedPrefixListEntriesCommand,
  GetManagedPrefixListEntriesCommandInput,
  GetManagedPrefixListEntriesCommandOutput,
} from "../commands/GetManagedPrefixListEntriesCommand";
import { EC2Client } from "../EC2Client";
import type { EC2PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateGetManagedPrefixListEntries: (
  config: EC2PaginationConfiguration,
  input: GetManagedPrefixListEntriesCommandInput,
  ...rest: any[]
) => ItemsPaginator<GetManagedPrefixListEntriesCommandOutput, NonNullable<GetManagedPrefixListEntriesCommandOutput["Entries"]>[number]> = createPaginator<
  EC2PaginationConfiguration,
  GetManagedPrefixListEntriesCommandInput,
  GetManagedPrefixListEntriesCommandOutput,
  NonNullable<GetManagedPrefixListEntriesCommandOutput["Entries"]>[number]
>(EC2Client, GetManagedPrefixListEntriesCommand, "NextToken", "NextToken", "MaxResults", "Entries");
