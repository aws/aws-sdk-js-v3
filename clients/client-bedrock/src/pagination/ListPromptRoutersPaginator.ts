// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { BedrockClient } from "../BedrockClient";
import {
  ListPromptRoutersCommand,
  ListPromptRoutersCommandInput,
  ListPromptRoutersCommandOutput,
} from "../commands/ListPromptRoutersCommand";
import type { BedrockPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListPromptRouters: (
  config: BedrockPaginationConfiguration,
  input: ListPromptRoutersCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListPromptRoutersCommandOutput, NonNullable<ListPromptRoutersCommandOutput["promptRouterSummaries"]>[number]> = createPaginator<
  BedrockPaginationConfiguration,
  ListPromptRoutersCommandInput,
  ListPromptRoutersCommandOutput,
  NonNullable<ListPromptRoutersCommandOutput["promptRouterSummaries"]>[number]
>(BedrockClient, ListPromptRoutersCommand, "nextToken", "nextToken", "maxResults", "promptRouterSummaries");
