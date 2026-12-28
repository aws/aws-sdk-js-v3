// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { BedrockAgentRuntimeClient } from "../BedrockAgentRuntimeClient";
import {
  ListFlowExecutionEventsCommand,
  ListFlowExecutionEventsCommandInput,
  ListFlowExecutionEventsCommandOutput,
} from "../commands/ListFlowExecutionEventsCommand";
import type { BedrockAgentRuntimePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListFlowExecutionEvents: (
  config: BedrockAgentRuntimePaginationConfiguration,
  input: ListFlowExecutionEventsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListFlowExecutionEventsCommandOutput, NonNullable<ListFlowExecutionEventsCommandOutput["flowExecutionEvents"]>[number]> = createPaginator<
  BedrockAgentRuntimePaginationConfiguration,
  ListFlowExecutionEventsCommandInput,
  ListFlowExecutionEventsCommandOutput,
  NonNullable<ListFlowExecutionEventsCommandOutput["flowExecutionEvents"]>[number]
>(BedrockAgentRuntimeClient, ListFlowExecutionEventsCommand, "nextToken", "nextToken", "maxResults", "flowExecutionEvents");
