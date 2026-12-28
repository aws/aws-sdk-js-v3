// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { BedrockAgentCoreControlClient } from "../BedrockAgentCoreControlClient";
import {
  ListDatasetExamplesCommand,
  ListDatasetExamplesCommandInput,
  ListDatasetExamplesCommandOutput,
} from "../commands/ListDatasetExamplesCommand";
import type { BedrockAgentCoreControlPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListDatasetExamples: (
  config: BedrockAgentCoreControlPaginationConfiguration,
  input: ListDatasetExamplesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListDatasetExamplesCommandOutput, NonNullable<ListDatasetExamplesCommandOutput["examples"]>[number]> = createPaginator<
  BedrockAgentCoreControlPaginationConfiguration,
  ListDatasetExamplesCommandInput,
  ListDatasetExamplesCommandOutput,
  NonNullable<ListDatasetExamplesCommandOutput["examples"]>[number]
>(BedrockAgentCoreControlClient, ListDatasetExamplesCommand, "nextToken", "nextToken", "maxResults", "examples");
