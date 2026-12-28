// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListTriggersCommand,
  ListTriggersCommandInput,
  ListTriggersCommandOutput,
} from "../commands/ListTriggersCommand";
import { DevOpsAgentClient } from "../DevOpsAgentClient";
import type { DevOpsAgentPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListTriggers: (
  config: DevOpsAgentPaginationConfiguration,
  input: ListTriggersCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListTriggersCommandOutput, NonNullable<ListTriggersCommandOutput["items"]>[number]> = createPaginator<
  DevOpsAgentPaginationConfiguration,
  ListTriggersCommandInput,
  ListTriggersCommandOutput,
  NonNullable<ListTriggersCommandOutput["items"]>[number]
>(DevOpsAgentClient, ListTriggersCommand, "nextToken", "nextToken", "maxResults", "items");
