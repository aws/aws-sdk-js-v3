// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListAIWorkloadConfigsCommand,
  ListAIWorkloadConfigsCommandInput,
  ListAIWorkloadConfigsCommandOutput,
} from "../commands/ListAIWorkloadConfigsCommand";
import { SageMakerClient } from "../SageMakerClient";
import type { SageMakerPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListAIWorkloadConfigs: (
  config: SageMakerPaginationConfiguration,
  input: ListAIWorkloadConfigsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListAIWorkloadConfigsCommandOutput, NonNullable<ListAIWorkloadConfigsCommandOutput["AIWorkloadConfigs"]>[number]> = createPaginator<
  SageMakerPaginationConfiguration,
  ListAIWorkloadConfigsCommandInput,
  ListAIWorkloadConfigsCommandOutput,
  NonNullable<ListAIWorkloadConfigsCommandOutput["AIWorkloadConfigs"]>[number]
>(SageMakerClient, ListAIWorkloadConfigsCommand, "NextToken", "NextToken", "MaxResults", "AIWorkloadConfigs");
