// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListModelQualityJobDefinitionsCommand,
  ListModelQualityJobDefinitionsCommandInput,
  ListModelQualityJobDefinitionsCommandOutput,
} from "../commands/ListModelQualityJobDefinitionsCommand";
import { SageMakerClient } from "../SageMakerClient";
import type { SageMakerPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListModelQualityJobDefinitions: (
  config: SageMakerPaginationConfiguration,
  input: ListModelQualityJobDefinitionsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListModelQualityJobDefinitionsCommandOutput, NonNullable<ListModelQualityJobDefinitionsCommandOutput["JobDefinitionSummaries"]>[number]> = createPaginator<
  SageMakerPaginationConfiguration,
  ListModelQualityJobDefinitionsCommandInput,
  ListModelQualityJobDefinitionsCommandOutput,
  NonNullable<ListModelQualityJobDefinitionsCommandOutput["JobDefinitionSummaries"]>[number]
>(SageMakerClient, ListModelQualityJobDefinitionsCommand, "NextToken", "NextToken", "MaxResults", "JobDefinitionSummaries");
