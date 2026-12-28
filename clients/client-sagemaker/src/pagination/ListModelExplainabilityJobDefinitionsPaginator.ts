// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListModelExplainabilityJobDefinitionsCommand,
  ListModelExplainabilityJobDefinitionsCommandInput,
  ListModelExplainabilityJobDefinitionsCommandOutput,
} from "../commands/ListModelExplainabilityJobDefinitionsCommand";
import { SageMakerClient } from "../SageMakerClient";
import type { SageMakerPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListModelExplainabilityJobDefinitions: (
  config: SageMakerPaginationConfiguration,
  input: ListModelExplainabilityJobDefinitionsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListModelExplainabilityJobDefinitionsCommandOutput, NonNullable<ListModelExplainabilityJobDefinitionsCommandOutput["JobDefinitionSummaries"]>[number]> = createPaginator<
  SageMakerPaginationConfiguration,
  ListModelExplainabilityJobDefinitionsCommandInput,
  ListModelExplainabilityJobDefinitionsCommandOutput,
  NonNullable<ListModelExplainabilityJobDefinitionsCommandOutput["JobDefinitionSummaries"]>[number]
>(SageMakerClient, ListModelExplainabilityJobDefinitionsCommand, "NextToken", "NextToken", "MaxResults", "JobDefinitionSummaries");
