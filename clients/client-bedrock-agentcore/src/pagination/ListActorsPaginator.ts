// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { BedrockAgentCoreClient } from "../BedrockAgentCoreClient";
import { ListActorsCommand, ListActorsCommandInput, ListActorsCommandOutput } from "../commands/ListActorsCommand";
import type { BedrockAgentCorePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListActors: (
  config: BedrockAgentCorePaginationConfiguration,
  input: ListActorsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListActorsCommandOutput, NonNullable<ListActorsCommandOutput["actorSummaries"]>[number]> = createPaginator<
  BedrockAgentCorePaginationConfiguration,
  ListActorsCommandInput,
  ListActorsCommandOutput,
  NonNullable<ListActorsCommandOutput["actorSummaries"]>[number]
>(BedrockAgentCoreClient, ListActorsCommand, "nextToken", "nextToken", "maxResults", "actorSummaries");
