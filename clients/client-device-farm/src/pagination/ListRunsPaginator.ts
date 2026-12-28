// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { ListRunsCommand, ListRunsCommandInput, ListRunsCommandOutput } from "../commands/ListRunsCommand";
import { DeviceFarmClient } from "../DeviceFarmClient";
import type { DeviceFarmPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListRuns: (
  config: DeviceFarmPaginationConfiguration,
  input: ListRunsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListRunsCommandOutput, NonNullable<ListRunsCommandOutput["runs"]>[number]> = createPaginator<
  DeviceFarmPaginationConfiguration,
  ListRunsCommandInput,
  ListRunsCommandOutput,
  NonNullable<ListRunsCommandOutput["runs"]>[number]
>(DeviceFarmClient, ListRunsCommand, "nextToken", "nextToken", "", "runs");
