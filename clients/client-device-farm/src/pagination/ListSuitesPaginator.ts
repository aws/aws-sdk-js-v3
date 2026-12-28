// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { ListSuitesCommand, ListSuitesCommandInput, ListSuitesCommandOutput } from "../commands/ListSuitesCommand";
import { DeviceFarmClient } from "../DeviceFarmClient";
import type { DeviceFarmPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListSuites: (
  config: DeviceFarmPaginationConfiguration,
  input: ListSuitesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListSuitesCommandOutput, NonNullable<ListSuitesCommandOutput["suites"]>[number]> = createPaginator<
  DeviceFarmPaginationConfiguration,
  ListSuitesCommandInput,
  ListSuitesCommandOutput,
  NonNullable<ListSuitesCommandOutput["suites"]>[number]
>(DeviceFarmClient, ListSuitesCommand, "nextToken", "nextToken", "", "suites");
