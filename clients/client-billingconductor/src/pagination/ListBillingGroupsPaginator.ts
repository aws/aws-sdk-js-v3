// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { BillingconductorClient } from "../BillingconductorClient";
import {
  ListBillingGroupsCommand,
  ListBillingGroupsCommandInput,
  ListBillingGroupsCommandOutput,
} from "../commands/ListBillingGroupsCommand";
import type { BillingconductorPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListBillingGroups: (
  config: BillingconductorPaginationConfiguration,
  input: ListBillingGroupsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListBillingGroupsCommandOutput, NonNullable<ListBillingGroupsCommandOutput["BillingGroups"]>[number]> = createPaginator<
  BillingconductorPaginationConfiguration,
  ListBillingGroupsCommandInput,
  ListBillingGroupsCommandOutput,
  NonNullable<ListBillingGroupsCommandOutput["BillingGroups"]>[number]
>(BillingconductorClient, ListBillingGroupsCommand, "NextToken", "NextToken", "MaxResults", "BillingGroups");
