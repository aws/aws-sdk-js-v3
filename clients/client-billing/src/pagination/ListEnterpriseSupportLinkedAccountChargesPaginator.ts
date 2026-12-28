// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { BillingClient } from "../BillingClient";
import {
  ListEnterpriseSupportLinkedAccountChargesCommand,
  ListEnterpriseSupportLinkedAccountChargesCommandInput,
  ListEnterpriseSupportLinkedAccountChargesCommandOutput,
} from "../commands/ListEnterpriseSupportLinkedAccountChargesCommand";
import type { BillingPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListEnterpriseSupportLinkedAccountCharges: (
  config: BillingPaginationConfiguration,
  input: ListEnterpriseSupportLinkedAccountChargesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListEnterpriseSupportLinkedAccountChargesCommandOutput, NonNullable<ListEnterpriseSupportLinkedAccountChargesCommandOutput["linkedAccount"]>[number]> = createPaginator<
  BillingPaginationConfiguration,
  ListEnterpriseSupportLinkedAccountChargesCommandInput,
  ListEnterpriseSupportLinkedAccountChargesCommandOutput,
  NonNullable<ListEnterpriseSupportLinkedAccountChargesCommandOutput["linkedAccount"]>[number]
>(BillingClient, ListEnterpriseSupportLinkedAccountChargesCommand, "nextToken", "nextToken", "maxResults", "linkedAccount");
