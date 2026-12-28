// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListFlowExecutionMessagesCommand,
  ListFlowExecutionMessagesCommandInput,
  ListFlowExecutionMessagesCommandOutput,
} from "../commands/ListFlowExecutionMessagesCommand";
import { IoTThingsGraphClient } from "../IoTThingsGraphClient";
import type { IoTThingsGraphPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListFlowExecutionMessages: (
  config: IoTThingsGraphPaginationConfiguration,
  input: ListFlowExecutionMessagesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListFlowExecutionMessagesCommandOutput, NonNullable<ListFlowExecutionMessagesCommandOutput["messages"]>[number]> = createPaginator<
  IoTThingsGraphPaginationConfiguration,
  ListFlowExecutionMessagesCommandInput,
  ListFlowExecutionMessagesCommandOutput,
  NonNullable<ListFlowExecutionMessagesCommandOutput["messages"]>[number]
>(IoTThingsGraphClient, ListFlowExecutionMessagesCommand, "nextToken", "nextToken", "maxResults", "messages");
