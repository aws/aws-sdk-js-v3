// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { ListModelsCommand, ListModelsCommandInput, ListModelsCommandOutput } from "../commands/ListModelsCommand";
import { SageMakerClient } from "../SageMakerClient";
import type { SageMakerPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListModels: (
  config: SageMakerPaginationConfiguration,
  input: ListModelsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListModelsCommandOutput, NonNullable<ListModelsCommandOutput["Models"]>[number]> = createPaginator<
  SageMakerPaginationConfiguration,
  ListModelsCommandInput,
  ListModelsCommandOutput,
  NonNullable<ListModelsCommandOutput["Models"]>[number]
>(SageMakerClient, ListModelsCommand, "NextToken", "NextToken", "MaxResults", "Models");
