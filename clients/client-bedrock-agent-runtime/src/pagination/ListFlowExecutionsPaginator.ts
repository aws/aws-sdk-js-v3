// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { BedrockAgentRuntimeClient } from "../BedrockAgentRuntimeClient";
import {
  ListFlowExecutionsCommand,
  ListFlowExecutionsCommandInput,
  ListFlowExecutionsCommandOutput,
} from "../commands/ListFlowExecutionsCommand";
import type { BedrockAgentRuntimePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListFlowExecutions: (
  config: BedrockAgentRuntimePaginationConfiguration,
  input: ListFlowExecutionsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListFlowExecutionsCommandOutput, NonNullable<ListFlowExecutionsCommandOutput["flowExecutionSummaries"]>[number]> = createPaginator<
  BedrockAgentRuntimePaginationConfiguration,
  ListFlowExecutionsCommandInput,
  ListFlowExecutionsCommandOutput,
  NonNullable<ListFlowExecutionsCommandOutput["flowExecutionSummaries"]>[number]
>(BedrockAgentRuntimeClient, ListFlowExecutionsCommand, "nextToken", "nextToken", "maxResults", "flowExecutionSummaries");
