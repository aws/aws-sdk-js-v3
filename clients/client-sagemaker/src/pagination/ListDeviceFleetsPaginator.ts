// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListDeviceFleetsCommand,
  ListDeviceFleetsCommandInput,
  ListDeviceFleetsCommandOutput,
} from "../commands/ListDeviceFleetsCommand";
import { SageMakerClient } from "../SageMakerClient";
import type { SageMakerPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListDeviceFleets: (
  config: SageMakerPaginationConfiguration,
  input: ListDeviceFleetsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListDeviceFleetsCommandOutput, NonNullable<ListDeviceFleetsCommandOutput["DeviceFleetSummaries"]>[number]> = createPaginator<
  SageMakerPaginationConfiguration,
  ListDeviceFleetsCommandInput,
  ListDeviceFleetsCommandOutput,
  NonNullable<ListDeviceFleetsCommandOutput["DeviceFleetSummaries"]>[number]
>(SageMakerClient, ListDeviceFleetsCommand, "NextToken", "NextToken", "MaxResults", "DeviceFleetSummaries");
