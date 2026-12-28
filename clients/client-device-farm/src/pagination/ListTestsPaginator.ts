// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { ListTestsCommand, ListTestsCommandInput, ListTestsCommandOutput } from "../commands/ListTestsCommand";
import { DeviceFarmClient } from "../DeviceFarmClient";
import type { DeviceFarmPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListTests: (
  config: DeviceFarmPaginationConfiguration,
  input: ListTestsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListTestsCommandOutput, NonNullable<ListTestsCommandOutput["tests"]>[number]> = createPaginator<
  DeviceFarmPaginationConfiguration,
  ListTestsCommandInput,
  ListTestsCommandOutput,
  NonNullable<ListTestsCommandOutput["tests"]>[number]
>(DeviceFarmClient, ListTestsCommand, "nextToken", "nextToken", "", "tests");
