// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListTopicRuleDestinationsCommand,
  ListTopicRuleDestinationsCommandInput,
  ListTopicRuleDestinationsCommandOutput,
} from "../commands/ListTopicRuleDestinationsCommand";
import { IoTClient } from "../IoTClient";
import type { IoTPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListTopicRuleDestinations: (
  config: IoTPaginationConfiguration,
  input: ListTopicRuleDestinationsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListTopicRuleDestinationsCommandOutput, NonNullable<ListTopicRuleDestinationsCommandOutput["destinationSummaries"]>[number]> = createPaginator<
  IoTPaginationConfiguration,
  ListTopicRuleDestinationsCommandInput,
  ListTopicRuleDestinationsCommandOutput,
  NonNullable<ListTopicRuleDestinationsCommandOutput["destinationSummaries"]>[number]
>(IoTClient, ListTopicRuleDestinationsCommand, "nextToken", "nextToken", "maxResults", "destinationSummaries");
