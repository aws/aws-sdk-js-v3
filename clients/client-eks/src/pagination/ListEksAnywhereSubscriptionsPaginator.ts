// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListEksAnywhereSubscriptionsCommand,
  ListEksAnywhereSubscriptionsCommandInput,
  ListEksAnywhereSubscriptionsCommandOutput,
} from "../commands/ListEksAnywhereSubscriptionsCommand";
import { EKSClient } from "../EKSClient";
import type { EKSPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListEksAnywhereSubscriptions: (
  config: EKSPaginationConfiguration,
  input: ListEksAnywhereSubscriptionsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListEksAnywhereSubscriptionsCommandOutput, NonNullable<ListEksAnywhereSubscriptionsCommandOutput["subscriptions"]>[number]> = createPaginator<
  EKSPaginationConfiguration,
  ListEksAnywhereSubscriptionsCommandInput,
  ListEksAnywhereSubscriptionsCommandOutput,
  NonNullable<ListEksAnywhereSubscriptionsCommandOutput["subscriptions"]>[number]
>(EKSClient, ListEksAnywhereSubscriptionsCommand, "nextToken", "nextToken", "maxResults", "subscriptions");
