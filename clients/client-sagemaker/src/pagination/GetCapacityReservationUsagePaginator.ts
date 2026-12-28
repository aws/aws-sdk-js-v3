// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  GetCapacityReservationUsageCommand,
  GetCapacityReservationUsageCommandInput,
  GetCapacityReservationUsageCommandOutput,
} from "../commands/GetCapacityReservationUsageCommand";
import { SageMakerClient } from "../SageMakerClient";
import type { SageMakerPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateGetCapacityReservationUsage: (
  config: SageMakerPaginationConfiguration,
  input: GetCapacityReservationUsageCommandInput,
  ...rest: any[]
) => ItemsPaginator<GetCapacityReservationUsageCommandOutput, NonNullable<GetCapacityReservationUsageCommandOutput["InstanceUsageSet"]>[number]> = createPaginator<
  SageMakerPaginationConfiguration,
  GetCapacityReservationUsageCommandInput,
  GetCapacityReservationUsageCommandOutput,
  NonNullable<GetCapacityReservationUsageCommandOutput["InstanceUsageSet"]>[number]
>(SageMakerClient, GetCapacityReservationUsageCommand, "NextToken", "NextToken", "MaxResults", "InstanceUsageSet");
