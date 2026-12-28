// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListVirtualMFADevicesCommand,
  ListVirtualMFADevicesCommandInput,
  ListVirtualMFADevicesCommandOutput,
} from "../commands/ListVirtualMFADevicesCommand";
import { IAMClient } from "../IAMClient";
import type { IAMPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListVirtualMFADevices: (
  config: IAMPaginationConfiguration,
  input: ListVirtualMFADevicesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListVirtualMFADevicesCommandOutput, NonNullable<ListVirtualMFADevicesCommandOutput["VirtualMFADevices"]>[number]> = createPaginator<
  IAMPaginationConfiguration,
  ListVirtualMFADevicesCommandInput,
  ListVirtualMFADevicesCommandOutput,
  NonNullable<ListVirtualMFADevicesCommandOutput["VirtualMFADevices"]>[number]
>(IAMClient, ListVirtualMFADevicesCommand, "Marker", "Marker", "MaxItems", "VirtualMFADevices");
