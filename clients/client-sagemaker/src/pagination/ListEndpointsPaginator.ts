// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListEndpointsCommand,
  ListEndpointsCommandInput,
  ListEndpointsCommandOutput,
} from "../commands/ListEndpointsCommand";
import { SageMakerClient } from "../SageMakerClient";
import type { SageMakerPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListEndpoints: (
  config: SageMakerPaginationConfiguration,
  input: ListEndpointsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListEndpointsCommandOutput, NonNullable<ListEndpointsCommandOutput["Endpoints"]>[number]> = createPaginator<
  SageMakerPaginationConfiguration,
  ListEndpointsCommandInput,
  ListEndpointsCommandOutput,
  NonNullable<ListEndpointsCommandOutput["Endpoints"]>[number]
>(SageMakerClient, ListEndpointsCommand, "NextToken", "NextToken", "MaxResults", "Endpoints");
