// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListFlowDefinitionsCommand,
  ListFlowDefinitionsCommandInput,
  ListFlowDefinitionsCommandOutput,
} from "../commands/ListFlowDefinitionsCommand";
import { SageMakerClient } from "../SageMakerClient";
import type { SageMakerPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListFlowDefinitions: (
  config: SageMakerPaginationConfiguration,
  input: ListFlowDefinitionsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListFlowDefinitionsCommandOutput, NonNullable<ListFlowDefinitionsCommandOutput["FlowDefinitionSummaries"]>[number]> = createPaginator<
  SageMakerPaginationConfiguration,
  ListFlowDefinitionsCommandInput,
  ListFlowDefinitionsCommandOutput,
  NonNullable<ListFlowDefinitionsCommandOutput["FlowDefinitionSummaries"]>[number]
>(SageMakerClient, ListFlowDefinitionsCommand, "NextToken", "NextToken", "MaxResults", "FlowDefinitionSummaries");
