// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { ListUploadsCommand, ListUploadsCommandInput, ListUploadsCommandOutput } from "../commands/ListUploadsCommand";
import { DeviceFarmClient } from "../DeviceFarmClient";
import type { DeviceFarmPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListUploads: (
  config: DeviceFarmPaginationConfiguration,
  input: ListUploadsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListUploadsCommandOutput, NonNullable<ListUploadsCommandOutput["uploads"]>[number]> = createPaginator<
  DeviceFarmPaginationConfiguration,
  ListUploadsCommandInput,
  ListUploadsCommandOutput,
  NonNullable<ListUploadsCommandOutput["uploads"]>[number]
>(DeviceFarmClient, ListUploadsCommand, "nextToken", "nextToken", "", "uploads");
