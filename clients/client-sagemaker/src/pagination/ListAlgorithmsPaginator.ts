// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListAlgorithmsCommand,
  ListAlgorithmsCommandInput,
  ListAlgorithmsCommandOutput,
} from "../commands/ListAlgorithmsCommand";
import { SageMakerClient } from "../SageMakerClient";
import type { SageMakerPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListAlgorithms: (
  config: SageMakerPaginationConfiguration,
  input: ListAlgorithmsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListAlgorithmsCommandOutput, NonNullable<ListAlgorithmsCommandOutput["AlgorithmSummaryList"]>[number]> = createPaginator<
  SageMakerPaginationConfiguration,
  ListAlgorithmsCommandInput,
  ListAlgorithmsCommandOutput,
  NonNullable<ListAlgorithmsCommandOutput["AlgorithmSummaryList"]>[number]
>(SageMakerClient, ListAlgorithmsCommand, "NextToken", "NextToken", "MaxResults", "AlgorithmSummaryList");
