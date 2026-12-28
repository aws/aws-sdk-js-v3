// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListClientDevicesAssociatedWithCoreDeviceCommand,
  ListClientDevicesAssociatedWithCoreDeviceCommandInput,
  ListClientDevicesAssociatedWithCoreDeviceCommandOutput,
} from "../commands/ListClientDevicesAssociatedWithCoreDeviceCommand";
import { GreengrassV2Client } from "../GreengrassV2Client";
import type { GreengrassV2PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListClientDevicesAssociatedWithCoreDevice: (
  config: GreengrassV2PaginationConfiguration,
  input: ListClientDevicesAssociatedWithCoreDeviceCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListClientDevicesAssociatedWithCoreDeviceCommandOutput, NonNullable<ListClientDevicesAssociatedWithCoreDeviceCommandOutput["associatedClientDevices"]>[number]> = createPaginator<
  GreengrassV2PaginationConfiguration,
  ListClientDevicesAssociatedWithCoreDeviceCommandInput,
  ListClientDevicesAssociatedWithCoreDeviceCommandOutput,
  NonNullable<ListClientDevicesAssociatedWithCoreDeviceCommandOutput["associatedClientDevices"]>[number]
>(GreengrassV2Client, ListClientDevicesAssociatedWithCoreDeviceCommand, "nextToken", "nextToken", "maxResults", "associatedClientDevices");
