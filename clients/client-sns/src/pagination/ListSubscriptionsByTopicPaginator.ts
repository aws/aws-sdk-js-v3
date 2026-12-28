// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListSubscriptionsByTopicCommand,
  ListSubscriptionsByTopicCommandInput,
  ListSubscriptionsByTopicCommandOutput,
} from "../commands/ListSubscriptionsByTopicCommand";
import { SNSClient } from "../SNSClient";
import type { SNSPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListSubscriptionsByTopic: (
  config: SNSPaginationConfiguration,
  input: ListSubscriptionsByTopicCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListSubscriptionsByTopicCommandOutput, NonNullable<ListSubscriptionsByTopicCommandOutput["Subscriptions"]>[number]> = createPaginator<
  SNSPaginationConfiguration,
  ListSubscriptionsByTopicCommandInput,
  ListSubscriptionsByTopicCommandOutput,
  NonNullable<ListSubscriptionsByTopicCommandOutput["Subscriptions"]>[number]
>(SNSClient, ListSubscriptionsByTopicCommand, "NextToken", "NextToken", "", "Subscriptions");
