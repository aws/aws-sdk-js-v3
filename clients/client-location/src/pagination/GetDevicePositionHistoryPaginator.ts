// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  GetDevicePositionHistoryCommand,
  GetDevicePositionHistoryCommandInput,
  GetDevicePositionHistoryCommandOutput,
} from "../commands/GetDevicePositionHistoryCommand";
import { LocationClient } from "../LocationClient";
import type { LocationPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateGetDevicePositionHistory: (
  config: LocationPaginationConfiguration,
  input: GetDevicePositionHistoryCommandInput,
  ...rest: any[]
) => ItemsPaginator<GetDevicePositionHistoryCommandOutput, NonNullable<GetDevicePositionHistoryCommandOutput["DevicePositions"]>[number]> = createPaginator<
  LocationPaginationConfiguration,
  GetDevicePositionHistoryCommandInput,
  GetDevicePositionHistoryCommandOutput,
  NonNullable<GetDevicePositionHistoryCommandOutput["DevicePositions"]>[number]
>(LocationClient, GetDevicePositionHistoryCommand, "NextToken", "NextToken", "MaxResults", "DevicePositions");
