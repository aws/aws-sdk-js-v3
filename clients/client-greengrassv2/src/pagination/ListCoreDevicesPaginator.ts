// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListCoreDevicesCommand,
  ListCoreDevicesCommandInput,
  ListCoreDevicesCommandOutput,
} from "../commands/ListCoreDevicesCommand";
import { GreengrassV2Client } from "../GreengrassV2Client";
import type { GreengrassV2PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListCoreDevices: (
  config: GreengrassV2PaginationConfiguration,
  input: ListCoreDevicesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListCoreDevicesCommandOutput, NonNullable<ListCoreDevicesCommandOutput["coreDevices"]>[number]> = createPaginator<
  GreengrassV2PaginationConfiguration,
  ListCoreDevicesCommandInput,
  ListCoreDevicesCommandOutput,
  NonNullable<ListCoreDevicesCommandOutput["coreDevices"]>[number]
>(GreengrassV2Client, ListCoreDevicesCommand, "nextToken", "nextToken", "maxResults", "coreDevices");
