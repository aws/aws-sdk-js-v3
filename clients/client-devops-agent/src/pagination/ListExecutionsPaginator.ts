// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListExecutionsCommand,
  ListExecutionsCommandInput,
  ListExecutionsCommandOutput,
} from "../commands/ListExecutionsCommand";
import { DevOpsAgentClient } from "../DevOpsAgentClient";
import type { DevOpsAgentPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListExecutions: (
  config: DevOpsAgentPaginationConfiguration,
  input: ListExecutionsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListExecutionsCommandOutput, NonNullable<ListExecutionsCommandOutput["executions"]>[number]> = createPaginator<
  DevOpsAgentPaginationConfiguration,
  ListExecutionsCommandInput,
  ListExecutionsCommandOutput,
  NonNullable<ListExecutionsCommandOutput["executions"]>[number]
>(DevOpsAgentClient, ListExecutionsCommand, "nextToken", "nextToken", "limit", "executions");
