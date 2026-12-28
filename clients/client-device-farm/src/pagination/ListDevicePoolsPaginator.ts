// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListDevicePoolsCommand,
  ListDevicePoolsCommandInput,
  ListDevicePoolsCommandOutput,
} from "../commands/ListDevicePoolsCommand";
import { DeviceFarmClient } from "../DeviceFarmClient";
import type { DeviceFarmPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListDevicePools: (
  config: DeviceFarmPaginationConfiguration,
  input: ListDevicePoolsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListDevicePoolsCommandOutput, NonNullable<ListDevicePoolsCommandOutput["devicePools"]>[number]> = createPaginator<
  DeviceFarmPaginationConfiguration,
  ListDevicePoolsCommandInput,
  ListDevicePoolsCommandOutput,
  NonNullable<ListDevicePoolsCommandOutput["devicePools"]>[number]
>(DeviceFarmClient, ListDevicePoolsCommand, "nextToken", "nextToken", "", "devicePools");
