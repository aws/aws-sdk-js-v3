// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { BraketClient } from "../BraketClient";
import {
  SearchQuantumTasksCommand,
  SearchQuantumTasksCommandInput,
  SearchQuantumTasksCommandOutput,
} from "../commands/SearchQuantumTasksCommand";
import type { BraketPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateSearchQuantumTasks: (
  config: BraketPaginationConfiguration,
  input: SearchQuantumTasksCommandInput,
  ...rest: any[]
) => ItemsPaginator<SearchQuantumTasksCommandOutput, NonNullable<SearchQuantumTasksCommandOutput["quantumTasks"]>[number]> = createPaginator<
  BraketPaginationConfiguration,
  SearchQuantumTasksCommandInput,
  SearchQuantumTasksCommandOutput,
  NonNullable<SearchQuantumTasksCommandOutput["quantumTasks"]>[number]
>(BraketClient, SearchQuantumTasksCommand, "nextToken", "nextToken", "maxResults", "quantumTasks");
