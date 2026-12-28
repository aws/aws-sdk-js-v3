// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { BedrockAgentRuntimeClient } from "../BedrockAgentRuntimeClient";
import {
  GetAgentMemoryCommand,
  GetAgentMemoryCommandInput,
  GetAgentMemoryCommandOutput,
} from "../commands/GetAgentMemoryCommand";
import type { BedrockAgentRuntimePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateGetAgentMemory: (
  config: BedrockAgentRuntimePaginationConfiguration,
  input: GetAgentMemoryCommandInput,
  ...rest: any[]
) => ItemsPaginator<GetAgentMemoryCommandOutput, NonNullable<GetAgentMemoryCommandOutput["memoryContents"]>[number]> = createPaginator<
  BedrockAgentRuntimePaginationConfiguration,
  GetAgentMemoryCommandInput,
  GetAgentMemoryCommandOutput,
  NonNullable<GetAgentMemoryCommandOutput["memoryContents"]>[number]
>(BedrockAgentRuntimeClient, GetAgentMemoryCommand, "nextToken", "nextToken", "maxItems", "memoryContents");
