// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListSubscriptionsCommand,
  ListSubscriptionsCommandInput,
  ListSubscriptionsCommandOutput,
} from "../commands/ListSubscriptionsCommand";
import { SNSClient } from "../SNSClient";
import type { SNSPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListSubscriptions: (
  config: SNSPaginationConfiguration,
  input: ListSubscriptionsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListSubscriptionsCommandOutput, NonNullable<ListSubscriptionsCommandOutput["Subscriptions"]>[number]> = createPaginator<
  SNSPaginationConfiguration,
  ListSubscriptionsCommandInput,
  ListSubscriptionsCommandOutput,
  NonNullable<ListSubscriptionsCommandOutput["Subscriptions"]>[number]
>(SNSClient, ListSubscriptionsCommand, "NextToken", "NextToken", "", "Subscriptions");
