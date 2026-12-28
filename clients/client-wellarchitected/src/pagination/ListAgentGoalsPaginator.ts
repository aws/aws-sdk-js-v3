// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListAgentGoalsCommand,
  ListAgentGoalsCommandInput,
  ListAgentGoalsCommandOutput,
} from "../commands/ListAgentGoalsCommand";
import { WellArchitectedClient } from "../WellArchitectedClient";
import type { WellArchitectedPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListAgentGoals: (
  config: WellArchitectedPaginationConfiguration,
  input: ListAgentGoalsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListAgentGoalsCommandOutput, NonNullable<ListAgentGoalsCommandOutput["items"]>[number]> = createPaginator<
  WellArchitectedPaginationConfiguration,
  ListAgentGoalsCommandInput,
  ListAgentGoalsCommandOutput,
  NonNullable<ListAgentGoalsCommandOutput["items"]>[number]
>(WellArchitectedClient, ListAgentGoalsCommand, "nextToken", "nextToken", "maxResults", "items");
