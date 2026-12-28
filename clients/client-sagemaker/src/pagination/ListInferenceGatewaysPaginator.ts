// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListInferenceGatewaysCommand,
  ListInferenceGatewaysCommandInput,
  ListInferenceGatewaysCommandOutput,
} from "../commands/ListInferenceGatewaysCommand";
import { SageMakerClient } from "../SageMakerClient";
import type { SageMakerPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListInferenceGateways: (
  config: SageMakerPaginationConfiguration,
  input: ListInferenceGatewaysCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListInferenceGatewaysCommandOutput, NonNullable<ListInferenceGatewaysCommandOutput["InferenceGatewaySummaries"]>[number]> = createPaginator<
  SageMakerPaginationConfiguration,
  ListInferenceGatewaysCommandInput,
  ListInferenceGatewaysCommandOutput,
  NonNullable<ListInferenceGatewaysCommandOutput["InferenceGatewaySummaries"]>[number]
>(SageMakerClient, ListInferenceGatewaysCommand, "NextToken", "NextToken", "MaxResults", "InferenceGatewaySummaries");
