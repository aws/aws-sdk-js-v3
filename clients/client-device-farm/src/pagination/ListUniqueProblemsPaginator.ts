// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListUniqueProblemsCommand,
  ListUniqueProblemsCommandInput,
  ListUniqueProblemsCommandOutput,
} from "../commands/ListUniqueProblemsCommand";
import { DeviceFarmClient } from "../DeviceFarmClient";
import type { ExecutionResult } from "../models/enums";
import type { DeviceFarmPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListUniqueProblems: (
  config: DeviceFarmPaginationConfiguration,
  input: ListUniqueProblemsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListUniqueProblemsCommandOutput, [ExecutionResult, Exclude<NonNullable<ListUniqueProblemsCommandOutput["uniqueProblems"]>[ExecutionResult], undefined>]> = createPaginator<
  DeviceFarmPaginationConfiguration,
  ListUniqueProblemsCommandInput,
  ListUniqueProblemsCommandOutput,
  [ExecutionResult, Exclude<NonNullable<ListUniqueProblemsCommandOutput["uniqueProblems"]>[ExecutionResult], undefined>]
>(DeviceFarmClient, ListUniqueProblemsCommand, "nextToken", "nextToken", "", "uniqueProblems");
