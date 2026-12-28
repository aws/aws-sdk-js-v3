// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { BillingconductorClient } from "../BillingconductorClient";
import {
  ListCustomLineItemVersionsCommand,
  ListCustomLineItemVersionsCommandInput,
  ListCustomLineItemVersionsCommandOutput,
} from "../commands/ListCustomLineItemVersionsCommand";
import type { BillingconductorPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListCustomLineItemVersions: (
  config: BillingconductorPaginationConfiguration,
  input: ListCustomLineItemVersionsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListCustomLineItemVersionsCommandOutput, NonNullable<ListCustomLineItemVersionsCommandOutput["CustomLineItemVersions"]>[number]> = createPaginator<
  BillingconductorPaginationConfiguration,
  ListCustomLineItemVersionsCommandInput,
  ListCustomLineItemVersionsCommandOutput,
  NonNullable<ListCustomLineItemVersionsCommandOutput["CustomLineItemVersions"]>[number]
>(BillingconductorClient, ListCustomLineItemVersionsCommand, "NextToken", "NextToken", "MaxResults", "CustomLineItemVersions");
