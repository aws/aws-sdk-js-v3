// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { BedrockAgentCoreClient } from "../BedrockAgentCoreClient";
import {
  ListBatchEvaluationsCommand,
  ListBatchEvaluationsCommandInput,
  ListBatchEvaluationsCommandOutput,
} from "../commands/ListBatchEvaluationsCommand";
import type { BedrockAgentCorePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListBatchEvaluations: (
  config: BedrockAgentCorePaginationConfiguration,
  input: ListBatchEvaluationsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListBatchEvaluationsCommandOutput, NonNullable<ListBatchEvaluationsCommandOutput["batchEvaluations"]>[number]> = createPaginator<
  BedrockAgentCorePaginationConfiguration,
  ListBatchEvaluationsCommandInput,
  ListBatchEvaluationsCommandOutput,
  NonNullable<ListBatchEvaluationsCommandOutput["batchEvaluations"]>[number]
>(BedrockAgentCoreClient, ListBatchEvaluationsCommand, "nextToken", "nextToken", "maxResults", "batchEvaluations");
