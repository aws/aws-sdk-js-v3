// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListExperimentsCommand,
  ListExperimentsCommandInput,
  ListExperimentsCommandOutput,
} from "../commands/ListExperimentsCommand";
import { SageMakerClient } from "../SageMakerClient";
import type { SageMakerPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListExperiments: (
  config: SageMakerPaginationConfiguration,
  input: ListExperimentsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListExperimentsCommandOutput, NonNullable<ListExperimentsCommandOutput["ExperimentSummaries"]>[number]> = createPaginator<
  SageMakerPaginationConfiguration,
  ListExperimentsCommandInput,
  ListExperimentsCommandOutput,
  NonNullable<ListExperimentsCommandOutput["ExperimentSummaries"]>[number]
>(SageMakerClient, ListExperimentsCommand, "NextToken", "NextToken", "MaxResults", "ExperimentSummaries");
