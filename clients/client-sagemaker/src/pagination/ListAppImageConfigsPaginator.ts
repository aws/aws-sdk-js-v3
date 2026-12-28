// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListAppImageConfigsCommand,
  ListAppImageConfigsCommandInput,
  ListAppImageConfigsCommandOutput,
} from "../commands/ListAppImageConfigsCommand";
import { SageMakerClient } from "../SageMakerClient";
import type { SageMakerPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListAppImageConfigs: (
  config: SageMakerPaginationConfiguration,
  input: ListAppImageConfigsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListAppImageConfigsCommandOutput, NonNullable<ListAppImageConfigsCommandOutput["AppImageConfigs"]>[number]> = createPaginator<
  SageMakerPaginationConfiguration,
  ListAppImageConfigsCommandInput,
  ListAppImageConfigsCommandOutput,
  NonNullable<ListAppImageConfigsCommandOutput["AppImageConfigs"]>[number]
>(SageMakerClient, ListAppImageConfigsCommand, "NextToken", "NextToken", "MaxResults", "AppImageConfigs");
