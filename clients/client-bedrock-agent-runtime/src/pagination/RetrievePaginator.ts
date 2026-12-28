// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { BedrockAgentRuntimeClient } from "../BedrockAgentRuntimeClient";
import { RetrieveCommand, RetrieveCommandInput, RetrieveCommandOutput } from "../commands/RetrieveCommand";
import type { BedrockAgentRuntimePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateRetrieve: (
  config: BedrockAgentRuntimePaginationConfiguration,
  input: RetrieveCommandInput,
  ...rest: any[]
) => ItemsPaginator<RetrieveCommandOutput, NonNullable<RetrieveCommandOutput["retrievalResults"]>[number]> = createPaginator<
  BedrockAgentRuntimePaginationConfiguration,
  RetrieveCommandInput,
  RetrieveCommandOutput,
  NonNullable<RetrieveCommandOutput["retrievalResults"]>[number]
>(BedrockAgentRuntimeClient, RetrieveCommand, "nextToken", "nextToken", "", "retrievalResults");
