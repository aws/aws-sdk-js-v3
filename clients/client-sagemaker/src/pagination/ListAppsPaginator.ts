// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { ListAppsCommand, ListAppsCommandInput, ListAppsCommandOutput } from "../commands/ListAppsCommand";
import { SageMakerClient } from "../SageMakerClient";
import type { SageMakerPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListApps: (
  config: SageMakerPaginationConfiguration,
  input: ListAppsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListAppsCommandOutput, NonNullable<ListAppsCommandOutput["Apps"]>[number]> = createPaginator<
  SageMakerPaginationConfiguration,
  ListAppsCommandInput,
  ListAppsCommandOutput,
  NonNullable<ListAppsCommandOutput["Apps"]>[number]
>(SageMakerClient, ListAppsCommand, "NextToken", "NextToken", "MaxResults", "Apps");
