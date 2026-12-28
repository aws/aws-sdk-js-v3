// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { BedrockAgentCoreClient } from "../BedrockAgentCoreClient";
import { ListEventsCommand, ListEventsCommandInput, ListEventsCommandOutput } from "../commands/ListEventsCommand";
import type { BedrockAgentCorePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListEvents: (
  config: BedrockAgentCorePaginationConfiguration,
  input: ListEventsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListEventsCommandOutput, NonNullable<ListEventsCommandOutput["events"]>[number]> = createPaginator<
  BedrockAgentCorePaginationConfiguration,
  ListEventsCommandInput,
  ListEventsCommandOutput,
  NonNullable<ListEventsCommandOutput["events"]>[number]
>(BedrockAgentCoreClient, ListEventsCommand, "nextToken", "nextToken", "maxResults", "events");
