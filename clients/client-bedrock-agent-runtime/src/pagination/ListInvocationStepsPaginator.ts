// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { BedrockAgentRuntimeClient } from "../BedrockAgentRuntimeClient";
import {
  ListInvocationStepsCommand,
  ListInvocationStepsCommandInput,
  ListInvocationStepsCommandOutput,
} from "../commands/ListInvocationStepsCommand";
import type { BedrockAgentRuntimePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListInvocationSteps: (
  config: BedrockAgentRuntimePaginationConfiguration,
  input: ListInvocationStepsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListInvocationStepsCommandOutput, NonNullable<ListInvocationStepsCommandOutput["invocationStepSummaries"]>[number]> = createPaginator<
  BedrockAgentRuntimePaginationConfiguration,
  ListInvocationStepsCommandInput,
  ListInvocationStepsCommandOutput,
  NonNullable<ListInvocationStepsCommandOutput["invocationStepSummaries"]>[number]
>(BedrockAgentRuntimeClient, ListInvocationStepsCommand, "nextToken", "nextToken", "maxResults", "invocationStepSummaries");
