// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListDataQualityJobDefinitionsCommand,
  ListDataQualityJobDefinitionsCommandInput,
  ListDataQualityJobDefinitionsCommandOutput,
} from "../commands/ListDataQualityJobDefinitionsCommand";
import { SageMakerClient } from "../SageMakerClient";
import type { SageMakerPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListDataQualityJobDefinitions: (
  config: SageMakerPaginationConfiguration,
  input: ListDataQualityJobDefinitionsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListDataQualityJobDefinitionsCommandOutput, NonNullable<ListDataQualityJobDefinitionsCommandOutput["JobDefinitionSummaries"]>[number]> = createPaginator<
  SageMakerPaginationConfiguration,
  ListDataQualityJobDefinitionsCommandInput,
  ListDataQualityJobDefinitionsCommandOutput,
  NonNullable<ListDataQualityJobDefinitionsCommandOutput["JobDefinitionSummaries"]>[number]
>(SageMakerClient, ListDataQualityJobDefinitionsCommand, "NextToken", "NextToken", "MaxResults", "JobDefinitionSummaries");
