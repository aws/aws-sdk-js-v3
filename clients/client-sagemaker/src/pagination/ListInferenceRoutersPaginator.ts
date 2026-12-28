// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListInferenceRoutersCommand,
  ListInferenceRoutersCommandInput,
  ListInferenceRoutersCommandOutput,
} from "../commands/ListInferenceRoutersCommand";
import { SageMakerClient } from "../SageMakerClient";
import type { SageMakerPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListInferenceRouters: (
  config: SageMakerPaginationConfiguration,
  input: ListInferenceRoutersCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListInferenceRoutersCommandOutput, NonNullable<ListInferenceRoutersCommandOutput["InferenceRouters"]>[number]> = createPaginator<
  SageMakerPaginationConfiguration,
  ListInferenceRoutersCommandInput,
  ListInferenceRoutersCommandOutput,
  NonNullable<ListInferenceRoutersCommandOutput["InferenceRouters"]>[number]
>(SageMakerClient, ListInferenceRoutersCommand, "NextToken", "NextToken", "MaxResults", "InferenceRouters");
