// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { Paginator } from "@smithy/types";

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
) => Paginator<ListLeaderboardsCommandOutput> = createPaginator<
  SageMakerPaginationConfiguration,
  ListLeaderboardsCommandInput,
  ListLeaderboardsCommandOutput
>(SageMakerClient, ListLeaderboardsCommand, "NextToken", "NextToken", "MaxResults");
