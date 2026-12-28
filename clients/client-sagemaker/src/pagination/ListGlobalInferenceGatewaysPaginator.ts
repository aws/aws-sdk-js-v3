// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListGlobalInferenceGatewaysCommand,
  ListGlobalInferenceGatewaysCommandInput,
  ListGlobalInferenceGatewaysCommandOutput,
} from "../commands/ListGlobalInferenceGatewaysCommand";
import { SageMakerClient } from "../SageMakerClient";
import type { SageMakerPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListGlobalInferenceGateways: (
  config: SageMakerPaginationConfiguration,
  input: ListGlobalInferenceGatewaysCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListGlobalInferenceGatewaysCommandOutput, NonNullable<ListGlobalInferenceGatewaysCommandOutput["GlobalInferenceGatewaySummaries"]>[number]> = createPaginator<
  SageMakerPaginationConfiguration,
  ListGlobalInferenceGatewaysCommandInput,
  ListGlobalInferenceGatewaysCommandOutput,
  NonNullable<ListGlobalInferenceGatewaysCommandOutput["GlobalInferenceGatewaySummaries"]>[number]
>(SageMakerClient, ListGlobalInferenceGatewaysCommand, "NextToken", "NextToken", "MaxResults", "GlobalInferenceGatewaySummaries");
