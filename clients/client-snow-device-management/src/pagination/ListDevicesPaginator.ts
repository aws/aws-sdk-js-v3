// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { ListDevicesCommand, ListDevicesCommandInput, ListDevicesCommandOutput } from "../commands/ListDevicesCommand";
import { SnowDeviceManagementClient } from "../SnowDeviceManagementClient";
import type { SnowDeviceManagementPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListDevices: (
  config: SnowDeviceManagementPaginationConfiguration,
  input: ListDevicesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListDevicesCommandOutput, NonNullable<ListDevicesCommandOutput["devices"]>[number]> = createPaginator<
  SnowDeviceManagementPaginationConfiguration,
  ListDevicesCommandInput,
  ListDevicesCommandOutput,
  NonNullable<ListDevicesCommandOutput["devices"]>[number]
>(SnowDeviceManagementClient, ListDevicesCommand, "nextToken", "nextToken", "maxResults", "devices");
