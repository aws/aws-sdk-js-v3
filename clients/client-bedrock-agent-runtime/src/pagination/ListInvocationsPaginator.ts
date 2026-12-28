// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { BedrockAgentRuntimeClient } from "../BedrockAgentRuntimeClient";
import {
  ListInvocationsCommand,
  ListInvocationsCommandInput,
  ListInvocationsCommandOutput,
} from "../commands/ListInvocationsCommand";
import type { BedrockAgentRuntimePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListInvocations: (
  config: BedrockAgentRuntimePaginationConfiguration,
  input: ListInvocationsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListInvocationsCommandOutput, NonNullable<ListInvocationsCommandOutput["invocationSummaries"]>[number]> = createPaginator<
  BedrockAgentRuntimePaginationConfiguration,
  ListInvocationsCommandInput,
  ListInvocationsCommandOutput,
  NonNullable<ListInvocationsCommandOutput["invocationSummaries"]>[number]
>(BedrockAgentRuntimeClient, ListInvocationsCommand, "nextToken", "nextToken", "maxResults", "invocationSummaries");
