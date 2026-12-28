// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListInferenceComponentsCommand,
  ListInferenceComponentsCommandInput,
  ListInferenceComponentsCommandOutput,
} from "../commands/ListInferenceComponentsCommand";
import { SageMakerClient } from "../SageMakerClient";
import type { SageMakerPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListInferenceComponents: (
  config: SageMakerPaginationConfiguration,
  input: ListInferenceComponentsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListInferenceComponentsCommandOutput, NonNullable<ListInferenceComponentsCommandOutput["InferenceComponents"]>[number]> = createPaginator<
  SageMakerPaginationConfiguration,
  ListInferenceComponentsCommandInput,
  ListInferenceComponentsCommandOutput,
  NonNullable<ListInferenceComponentsCommandOutput["InferenceComponents"]>[number]
>(SageMakerClient, ListInferenceComponentsCommand, "NextToken", "NextToken", "MaxResults", "InferenceComponents");
