// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  GetGroupsForCapacityReservationCommand,
  GetGroupsForCapacityReservationCommandInput,
  GetGroupsForCapacityReservationCommandOutput,
} from "../commands/GetGroupsForCapacityReservationCommand";
import { EC2Client } from "../EC2Client";
import type { EC2PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateGetGroupsForCapacityReservation: (
  config: EC2PaginationConfiguration,
  input: GetGroupsForCapacityReservationCommandInput,
  ...rest: any[]
) => ItemsPaginator<GetGroupsForCapacityReservationCommandOutput, NonNullable<GetGroupsForCapacityReservationCommandOutput["CapacityReservationGroups"]>[number]> = createPaginator<
  EC2PaginationConfiguration,
  GetGroupsForCapacityReservationCommandInput,
  GetGroupsForCapacityReservationCommandOutput,
  NonNullable<GetGroupsForCapacityReservationCommandOutput["CapacityReservationGroups"]>[number]
>(EC2Client, GetGroupsForCapacityReservationCommand, "NextToken", "NextToken", "MaxResults", "CapacityReservationGroups");
