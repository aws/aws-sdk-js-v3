// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { BedrockAgentCoreClient } from "../BedrockAgentCoreClient";
import {
  ListDatasetGenerationsCommand,
  ListDatasetGenerationsCommandInput,
  ListDatasetGenerationsCommandOutput,
} from "../commands/ListDatasetGenerationsCommand";
import type { BedrockAgentCorePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListDatasetGenerations: (
  config: BedrockAgentCorePaginationConfiguration,
  input: ListDatasetGenerationsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListDatasetGenerationsCommandOutput, NonNullable<ListDatasetGenerationsCommandOutput["datasetGenerations"]>[number]> = createPaginator<
  BedrockAgentCorePaginationConfiguration,
  ListDatasetGenerationsCommandInput,
  ListDatasetGenerationsCommandOutput,
  NonNullable<ListDatasetGenerationsCommandOutput["datasetGenerations"]>[number]
>(BedrockAgentCoreClient, ListDatasetGenerationsCommand, "nextToken", "nextToken", "maxResults", "datasetGenerations");
