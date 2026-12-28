// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListPrefetchSchedulesCommand,
  ListPrefetchSchedulesCommandInput,
  ListPrefetchSchedulesCommandOutput,
} from "../commands/ListPrefetchSchedulesCommand";
import { MediaTailorClient } from "../MediaTailorClient";
import type { MediaTailorPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListPrefetchSchedules: (
  config: MediaTailorPaginationConfiguration,
  input: ListPrefetchSchedulesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListPrefetchSchedulesCommandOutput, NonNullable<ListPrefetchSchedulesCommandOutput["Items"]>[number]> = createPaginator<
  MediaTailorPaginationConfiguration,
  ListPrefetchSchedulesCommandInput,
  ListPrefetchSchedulesCommandOutput,
  NonNullable<ListPrefetchSchedulesCommandOutput["Items"]>[number]
>(MediaTailorClient, ListPrefetchSchedulesCommand, "NextToken", "NextToken", "MaxResults", "Items");
