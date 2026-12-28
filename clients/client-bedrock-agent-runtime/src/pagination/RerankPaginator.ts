// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { BedrockAgentRuntimeClient } from "../BedrockAgentRuntimeClient";
import { RerankCommand, RerankCommandInput, RerankCommandOutput } from "../commands/RerankCommand";
import type { BedrockAgentRuntimePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateRerank: (
  config: BedrockAgentRuntimePaginationConfiguration,
  input: RerankCommandInput,
  ...rest: any[]
) => ItemsPaginator<RerankCommandOutput, NonNullable<RerankCommandOutput["results"]>[number]> = createPaginator<
  BedrockAgentRuntimePaginationConfiguration,
  RerankCommandInput,
  RerankCommandOutput,
  NonNullable<RerankCommandOutput["results"]>[number]
>(BedrockAgentRuntimeClient, RerankCommand, "nextToken", "nextToken", "", "results");
