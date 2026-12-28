// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListMlflowAppsCommand,
  ListMlflowAppsCommandInput,
  ListMlflowAppsCommandOutput,
} from "../commands/ListMlflowAppsCommand";
import { SageMakerClient } from "../SageMakerClient";
import type { SageMakerPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListMlflowApps: (
  config: SageMakerPaginationConfiguration,
  input: ListMlflowAppsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListMlflowAppsCommandOutput, NonNullable<ListMlflowAppsCommandOutput["Summaries"]>[number]> = createPaginator<
  SageMakerPaginationConfiguration,
  ListMlflowAppsCommandInput,
  ListMlflowAppsCommandOutput,
  NonNullable<ListMlflowAppsCommandOutput["Summaries"]>[number]
>(SageMakerClient, ListMlflowAppsCommand, "NextToken", "NextToken", "MaxResults", "Summaries");
