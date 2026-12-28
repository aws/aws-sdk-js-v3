// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListInferenceExperimentsCommand,
  ListInferenceExperimentsCommandInput,
  ListInferenceExperimentsCommandOutput,
} from "../commands/ListInferenceExperimentsCommand";
import { SageMakerClient } from "../SageMakerClient";
import type { SageMakerPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListInferenceExperiments: (
  config: SageMakerPaginationConfiguration,
  input: ListInferenceExperimentsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListInferenceExperimentsCommandOutput, NonNullable<ListInferenceExperimentsCommandOutput["InferenceExperiments"]>[number]> = createPaginator<
  SageMakerPaginationConfiguration,
  ListInferenceExperimentsCommandInput,
  ListInferenceExperimentsCommandOutput,
  NonNullable<ListInferenceExperimentsCommandOutput["InferenceExperiments"]>[number]
>(SageMakerClient, ListInferenceExperimentsCommand, "NextToken", "NextToken", "MaxResults", "InferenceExperiments");
