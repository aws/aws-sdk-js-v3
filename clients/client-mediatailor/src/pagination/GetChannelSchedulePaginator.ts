// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  GetChannelScheduleCommand,
  GetChannelScheduleCommandInput,
  GetChannelScheduleCommandOutput,
} from "../commands/GetChannelScheduleCommand";
import { MediaTailorClient } from "../MediaTailorClient";
import type { MediaTailorPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateGetChannelSchedule: (
  config: MediaTailorPaginationConfiguration,
  input: GetChannelScheduleCommandInput,
  ...rest: any[]
) => ItemsPaginator<GetChannelScheduleCommandOutput, NonNullable<GetChannelScheduleCommandOutput["Items"]>[number]> = createPaginator<
  MediaTailorPaginationConfiguration,
  GetChannelScheduleCommandInput,
  GetChannelScheduleCommandOutput,
  NonNullable<GetChannelScheduleCommandOutput["Items"]>[number]
>(MediaTailorClient, GetChannelScheduleCommand, "NextToken", "NextToken", "MaxResults", "Items");
