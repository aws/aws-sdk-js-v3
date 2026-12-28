// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  GetManagedPrefixListAssociationsCommand,
  GetManagedPrefixListAssociationsCommandInput,
  GetManagedPrefixListAssociationsCommandOutput,
} from "../commands/GetManagedPrefixListAssociationsCommand";
import { EC2Client } from "../EC2Client";
import type { EC2PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateGetManagedPrefixListAssociations: (
  config: EC2PaginationConfiguration,
  input: GetManagedPrefixListAssociationsCommandInput,
  ...rest: any[]
) => ItemsPaginator<GetManagedPrefixListAssociationsCommandOutput, NonNullable<GetManagedPrefixListAssociationsCommandOutput["PrefixListAssociations"]>[number]> = createPaginator<
  EC2PaginationConfiguration,
  GetManagedPrefixListAssociationsCommandInput,
  GetManagedPrefixListAssociationsCommandOutput,
  NonNullable<GetManagedPrefixListAssociationsCommandOutput["PrefixListAssociations"]>[number]
>(EC2Client, GetManagedPrefixListAssociationsCommand, "NextToken", "NextToken", "MaxResults", "PrefixListAssociations");
