// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { ListGoalsCommand, ListGoalsCommandInput, ListGoalsCommandOutput } from "../commands/ListGoalsCommand";
import { DevOpsAgentClient } from "../DevOpsAgentClient";
import type { DevOpsAgentPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListGoals: (
  config: DevOpsAgentPaginationConfiguration,
  input: ListGoalsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListGoalsCommandOutput, NonNullable<ListGoalsCommandOutput["goals"]>[number]> = createPaginator<
  DevOpsAgentPaginationConfiguration,
  ListGoalsCommandInput,
  ListGoalsCommandOutput,
  NonNullable<ListGoalsCommandOutput["goals"]>[number]
>(DevOpsAgentClient, ListGoalsCommand, "nextToken", "nextToken", "limit", "goals");
