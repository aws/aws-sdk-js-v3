// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { BedrockAgentCoreControlClient } from "../BedrockAgentCoreControlClient";
import {
  ListCodeInterpretersCommand,
  ListCodeInterpretersCommandInput,
  ListCodeInterpretersCommandOutput,
} from "../commands/ListCodeInterpretersCommand";
import type { BedrockAgentCoreControlPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListCodeInterpreters: (
  config: BedrockAgentCoreControlPaginationConfiguration,
  input: ListCodeInterpretersCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListCodeInterpretersCommandOutput, NonNullable<ListCodeInterpretersCommandOutput["codeInterpreterSummaries"]>[number]> = createPaginator<
  BedrockAgentCoreControlPaginationConfiguration,
  ListCodeInterpretersCommandInput,
  ListCodeInterpretersCommandOutput,
  NonNullable<ListCodeInterpretersCommandOutput["codeInterpreterSummaries"]>[number]
>(BedrockAgentCoreControlClient, ListCodeInterpretersCommand, "nextToken", "nextToken", "maxResults", "codeInterpreterSummaries");
