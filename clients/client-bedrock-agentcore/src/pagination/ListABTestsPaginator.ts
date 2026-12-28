// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { BedrockAgentCoreClient } from "../BedrockAgentCoreClient";
import { ListABTestsCommand, ListABTestsCommandInput, ListABTestsCommandOutput } from "../commands/ListABTestsCommand";
import type { BedrockAgentCorePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListABTests: (
  config: BedrockAgentCorePaginationConfiguration,
  input: ListABTestsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListABTestsCommandOutput, NonNullable<ListABTestsCommandOutput["abTests"]>[number]> = createPaginator<
  BedrockAgentCorePaginationConfiguration,
  ListABTestsCommandInput,
  ListABTestsCommandOutput,
  NonNullable<ListABTestsCommandOutput["abTests"]>[number]
>(BedrockAgentCoreClient, ListABTestsCommand, "nextToken", "nextToken", "maxResults", "abTests");
