// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListStageDevicesCommand,
  ListStageDevicesCommandInput,
  ListStageDevicesCommandOutput,
} from "../commands/ListStageDevicesCommand";
import { SageMakerClient } from "../SageMakerClient";
import type { SageMakerPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListStageDevices: (
  config: SageMakerPaginationConfiguration,
  input: ListStageDevicesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListStageDevicesCommandOutput, NonNullable<ListStageDevicesCommandOutput["DeviceDeploymentSummaries"]>[number]> = createPaginator<
  SageMakerPaginationConfiguration,
  ListStageDevicesCommandInput,
  ListStageDevicesCommandOutput,
  NonNullable<ListStageDevicesCommandOutput["DeviceDeploymentSummaries"]>[number]
>(SageMakerClient, ListStageDevicesCommand, "NextToken", "NextToken", "MaxResults", "DeviceDeploymentSummaries");
