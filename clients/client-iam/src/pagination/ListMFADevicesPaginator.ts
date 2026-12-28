// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListMFADevicesCommand,
  ListMFADevicesCommandInput,
  ListMFADevicesCommandOutput,
} from "../commands/ListMFADevicesCommand";
import { IAMClient } from "../IAMClient";
import type { IAMPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListMFADevices: (
  config: IAMPaginationConfiguration,
  input: ListMFADevicesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListMFADevicesCommandOutput, NonNullable<ListMFADevicesCommandOutput["MFADevices"]>[number]> = createPaginator<
  IAMPaginationConfiguration,
  ListMFADevicesCommandInput,
  ListMFADevicesCommandOutput,
  NonNullable<ListMFADevicesCommandOutput["MFADevices"]>[number]
>(IAMClient, ListMFADevicesCommand, "Marker", "Marker", "MaxItems", "MFADevices");
