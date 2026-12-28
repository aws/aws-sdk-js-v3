// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { ListSamplesCommand, ListSamplesCommandInput, ListSamplesCommandOutput } from "../commands/ListSamplesCommand";
import { DeviceFarmClient } from "../DeviceFarmClient";
import type { DeviceFarmPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListSamples: (
  config: DeviceFarmPaginationConfiguration,
  input: ListSamplesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListSamplesCommandOutput, NonNullable<ListSamplesCommandOutput["samples"]>[number]> = createPaginator<
  DeviceFarmPaginationConfiguration,
  ListSamplesCommandInput,
  ListSamplesCommandOutput,
  NonNullable<ListSamplesCommandOutput["samples"]>[number]
>(DeviceFarmClient, ListSamplesCommand, "nextToken", "nextToken", "", "samples");
