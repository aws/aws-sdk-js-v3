// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListSubscriptionsCommand,
  ListSubscriptionsCommandInput,
  ListSubscriptionsCommandOutput,
} from "../commands/ListSubscriptionsCommand";
import { ConnectHealthClient } from "../ConnectHealthClient";
import type { ConnectHealthPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListSubscriptions: (
  config: ConnectHealthPaginationConfiguration,
  input: ListSubscriptionsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListSubscriptionsCommandOutput, NonNullable<ListSubscriptionsCommandOutput["subscriptions"]>[number]> = createPaginator<
  ConnectHealthPaginationConfiguration,
  ListSubscriptionsCommandInput,
  ListSubscriptionsCommandOutput,
  NonNullable<ListSubscriptionsCommandOutput["subscriptions"]>[number]
>(ConnectHealthClient, ListSubscriptionsCommand, "nextToken", "nextToken", "maxResults", "subscriptions");
