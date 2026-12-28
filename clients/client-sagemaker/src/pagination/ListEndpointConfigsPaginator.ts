// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListEndpointConfigsCommand,
  ListEndpointConfigsCommandInput,
  ListEndpointConfigsCommandOutput,
} from "../commands/ListEndpointConfigsCommand";
import { SageMakerClient } from "../SageMakerClient";
import type { SageMakerPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListEndpointConfigs: (
  config: SageMakerPaginationConfiguration,
  input: ListEndpointConfigsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListEndpointConfigsCommandOutput, NonNullable<ListEndpointConfigsCommandOutput["EndpointConfigs"]>[number]> = createPaginator<
  SageMakerPaginationConfiguration,
  ListEndpointConfigsCommandInput,
  ListEndpointConfigsCommandOutput,
  NonNullable<ListEndpointConfigsCommandOutput["EndpointConfigs"]>[number]
>(SageMakerClient, ListEndpointConfigsCommand, "NextToken", "NextToken", "MaxResults", "EndpointConfigs");
