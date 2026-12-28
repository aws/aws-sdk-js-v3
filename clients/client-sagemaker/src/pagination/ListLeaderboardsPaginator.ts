// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListLeaderboardsCommand,
  ListLeaderboardsCommandInput,
  ListLeaderboardsCommandOutput,
} from "../commands/ListLeaderboardsCommand";
import { SageMakerClient } from "../SageMakerClient";
import type { SageMakerPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListLeaderboards: (
  config: SageMakerPaginationConfiguration,
  input: ListLeaderboardsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListLeaderboardsCommandOutput, NonNullable<ListLeaderboardsCommandOutput["Items"]>[number]> = createPaginator<
  SageMakerPaginationConfiguration,
  ListLeaderboardsCommandInput,
  ListLeaderboardsCommandOutput,
  NonNullable<ListLeaderboardsCommandOutput["Items"]>[number]
>(SageMakerClient, ListLeaderboardsCommand, "NextToken", "NextToken", "MaxResults", "Items");
