// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { GetDevicesCommand, GetDevicesCommandInput, GetDevicesCommandOutput } from "../commands/GetDevicesCommand";
import { NetworkManagerClient } from "../NetworkManagerClient";
import type { NetworkManagerPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateGetDevices: (
  config: NetworkManagerPaginationConfiguration,
  input: GetDevicesCommandInput,
  ...rest: any[]
) => ItemsPaginator<GetDevicesCommandOutput, NonNullable<GetDevicesCommandOutput["Devices"]>[number]> = createPaginator<
  NetworkManagerPaginationConfiguration,
  GetDevicesCommandInput,
  GetDevicesCommandOutput,
  NonNullable<GetDevicesCommandOutput["Devices"]>[number]
>(NetworkManagerClient, GetDevicesCommand, "NextToken", "NextToken", "MaxResults", "Devices");
