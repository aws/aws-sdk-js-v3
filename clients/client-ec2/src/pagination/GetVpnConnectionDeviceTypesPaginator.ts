// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  GetVpnConnectionDeviceTypesCommand,
  GetVpnConnectionDeviceTypesCommandInput,
  GetVpnConnectionDeviceTypesCommandOutput,
} from "../commands/GetVpnConnectionDeviceTypesCommand";
import { EC2Client } from "../EC2Client";
import type { EC2PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateGetVpnConnectionDeviceTypes: (
  config: EC2PaginationConfiguration,
  input: GetVpnConnectionDeviceTypesCommandInput,
  ...rest: any[]
) => ItemsPaginator<GetVpnConnectionDeviceTypesCommandOutput, NonNullable<GetVpnConnectionDeviceTypesCommandOutput["VpnConnectionDeviceTypes"]>[number]> = createPaginator<
  EC2PaginationConfiguration,
  GetVpnConnectionDeviceTypesCommandInput,
  GetVpnConnectionDeviceTypesCommandOutput,
  NonNullable<GetVpnConnectionDeviceTypesCommandOutput["VpnConnectionDeviceTypes"]>[number]
>(EC2Client, GetVpnConnectionDeviceTypesCommand, "NextToken", "NextToken", "MaxResults", "VpnConnectionDeviceTypes");
