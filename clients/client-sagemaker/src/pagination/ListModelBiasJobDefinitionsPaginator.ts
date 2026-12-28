// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListModelBiasJobDefinitionsCommand,
  ListModelBiasJobDefinitionsCommandInput,
  ListModelBiasJobDefinitionsCommandOutput,
} from "../commands/ListModelBiasJobDefinitionsCommand";
import { SageMakerClient } from "../SageMakerClient";
import type { SageMakerPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListModelBiasJobDefinitions: (
  config: SageMakerPaginationConfiguration,
  input: ListModelBiasJobDefinitionsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListModelBiasJobDefinitionsCommandOutput, NonNullable<ListModelBiasJobDefinitionsCommandOutput["JobDefinitionSummaries"]>[number]> = createPaginator<
  SageMakerPaginationConfiguration,
  ListModelBiasJobDefinitionsCommandInput,
  ListModelBiasJobDefinitionsCommandOutput,
  NonNullable<ListModelBiasJobDefinitionsCommandOutput["JobDefinitionSummaries"]>[number]
>(SageMakerClient, ListModelBiasJobDefinitionsCommand, "NextToken", "NextToken", "MaxResults", "JobDefinitionSummaries");
