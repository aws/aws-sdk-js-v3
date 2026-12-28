// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { ListDevicesCommand, ListDevicesCommandInput, ListDevicesCommandOutput } from "../commands/ListDevicesCommand";
import { SageMakerClient } from "../SageMakerClient";
import type { SageMakerPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListDevices: (
  config: SageMakerPaginationConfiguration,
  input: ListDevicesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListDevicesCommandOutput, NonNullable<ListDevicesCommandOutput["DeviceSummaries"]>[number]> = createPaginator<
  SageMakerPaginationConfiguration,
  ListDevicesCommandInput,
  ListDevicesCommandOutput,
  NonNullable<ListDevicesCommandOutput["DeviceSummaries"]>[number]
>(SageMakerClient, ListDevicesCommand, "NextToken", "NextToken", "MaxResults", "DeviceSummaries");
