// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeVTLDevicesCommand,
  DescribeVTLDevicesCommandInput,
  DescribeVTLDevicesCommandOutput,
} from "../commands/DescribeVTLDevicesCommand";
import { StorageGatewayClient } from "../StorageGatewayClient";
import type { StorageGatewayPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeVTLDevices: (
  config: StorageGatewayPaginationConfiguration,
  input: DescribeVTLDevicesCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeVTLDevicesCommandOutput, NonNullable<DescribeVTLDevicesCommandOutput["VTLDevices"]>[number]> = createPaginator<
  StorageGatewayPaginationConfiguration,
  DescribeVTLDevicesCommandInput,
  DescribeVTLDevicesCommandOutput,
  NonNullable<DescribeVTLDevicesCommandOutput["VTLDevices"]>[number]
>(StorageGatewayClient, DescribeVTLDevicesCommand, "Marker", "Marker", "Limit", "VTLDevices");
