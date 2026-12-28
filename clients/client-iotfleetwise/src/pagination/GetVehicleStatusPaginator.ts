// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  GetVehicleStatusCommand,
  GetVehicleStatusCommandInput,
  GetVehicleStatusCommandOutput,
} from "../commands/GetVehicleStatusCommand";
import { IoTFleetWiseClient } from "../IoTFleetWiseClient";
import type { IoTFleetWisePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateGetVehicleStatus: (
  config: IoTFleetWisePaginationConfiguration,
  input: GetVehicleStatusCommandInput,
  ...rest: any[]
) => ItemsPaginator<GetVehicleStatusCommandOutput, NonNullable<GetVehicleStatusCommandOutput["campaigns"]>[number]> = createPaginator<
  IoTFleetWisePaginationConfiguration,
  GetVehicleStatusCommandInput,
  GetVehicleStatusCommandOutput,
  NonNullable<GetVehicleStatusCommandOutput["campaigns"]>[number]
>(IoTFleetWiseClient, GetVehicleStatusCommand, "nextToken", "nextToken", "maxResults", "campaigns");
