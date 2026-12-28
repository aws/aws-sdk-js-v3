// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListRetainedMessagesCommand,
  ListRetainedMessagesCommandInput,
  ListRetainedMessagesCommandOutput,
} from "../commands/ListRetainedMessagesCommand";
import { IoTDataPlaneClient } from "../IoTDataPlaneClient";
import type { IoTDataPlanePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListRetainedMessages: (
  config: IoTDataPlanePaginationConfiguration,
  input: ListRetainedMessagesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListRetainedMessagesCommandOutput, NonNullable<ListRetainedMessagesCommandOutput["retainedTopics"]>[number]> = createPaginator<
  IoTDataPlanePaginationConfiguration,
  ListRetainedMessagesCommandInput,
  ListRetainedMessagesCommandOutput,
  NonNullable<ListRetainedMessagesCommandOutput["retainedTopics"]>[number]
>(IoTDataPlaneClient, ListRetainedMessagesCommand, "nextToken", "nextToken", "maxResults", "retainedTopics");
