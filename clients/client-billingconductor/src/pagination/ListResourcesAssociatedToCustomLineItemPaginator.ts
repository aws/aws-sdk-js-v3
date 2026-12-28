// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { BillingconductorClient } from "../BillingconductorClient";
import {
  ListResourcesAssociatedToCustomLineItemCommand,
  ListResourcesAssociatedToCustomLineItemCommandInput,
  ListResourcesAssociatedToCustomLineItemCommandOutput,
} from "../commands/ListResourcesAssociatedToCustomLineItemCommand";
import type { BillingconductorPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListResourcesAssociatedToCustomLineItem: (
  config: BillingconductorPaginationConfiguration,
  input: ListResourcesAssociatedToCustomLineItemCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListResourcesAssociatedToCustomLineItemCommandOutput, NonNullable<ListResourcesAssociatedToCustomLineItemCommandOutput["AssociatedResources"]>[number]> = createPaginator<
  BillingconductorPaginationConfiguration,
  ListResourcesAssociatedToCustomLineItemCommandInput,
  ListResourcesAssociatedToCustomLineItemCommandOutput,
  NonNullable<ListResourcesAssociatedToCustomLineItemCommandOutput["AssociatedResources"]>[number]
>(BillingconductorClient, ListResourcesAssociatedToCustomLineItemCommand, "NextToken", "NextToken", "MaxResults", "AssociatedResources");
