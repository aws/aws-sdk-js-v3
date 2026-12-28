// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { ListDevicesCommand, ListDevicesCommandInput, ListDevicesCommandOutput } from "../commands/ListDevicesCommand";
import { DeviceFarmClient } from "../DeviceFarmClient";
import type { DeviceFarmPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListDevices: (
  config: DeviceFarmPaginationConfiguration,
  input: ListDevicesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListDevicesCommandOutput, NonNullable<ListDevicesCommandOutput["devices"]>[number]> = createPaginator<
  DeviceFarmPaginationConfiguration,
  ListDevicesCommandInput,
  ListDevicesCommandOutput,
  NonNullable<ListDevicesCommandOutput["devices"]>[number]
>(DeviceFarmClient, ListDevicesCommand, "nextToken", "nextToken", "", "devices");
