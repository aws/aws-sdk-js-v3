// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { AppMonetizationClient } from "../AppMonetizationClient";
import {
  ListSubscriptionsCommand,
  ListSubscriptionsCommandInput,
  ListSubscriptionsCommandOutput,
} from "../commands/ListSubscriptionsCommand";
import type { AppMonetizationPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListSubscriptions: (
  config: AppMonetizationPaginationConfiguration,
  input: ListSubscriptionsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListSubscriptionsCommandOutput, NonNullable<ListSubscriptionsCommandOutput["items"]>[number]> = createPaginator<
  AppMonetizationPaginationConfiguration,
  ListSubscriptionsCommandInput,
  ListSubscriptionsCommandOutput,
  NonNullable<ListSubscriptionsCommandOutput["items"]>[number]
>(AppMonetizationClient, ListSubscriptionsCommand, "nextToken", "nextToken", "maxResults", "items");
