// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListSchedulesCommand,
  ListSchedulesCommandInput,
  ListSchedulesCommandOutput,
} from "../commands/ListSchedulesCommand";
import { DataBrewClient } from "../DataBrewClient";
import type { DataBrewPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListSchedules: (
  config: DataBrewPaginationConfiguration,
  input: ListSchedulesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListSchedulesCommandOutput, NonNullable<ListSchedulesCommandOutput["Schedules"]>[number]> = createPaginator<
  DataBrewPaginationConfiguration,
  ListSchedulesCommandInput,
  ListSchedulesCommandOutput,
  NonNullable<ListSchedulesCommandOutput["Schedules"]>[number]
>(DataBrewClient, ListSchedulesCommand, "NextToken", "NextToken", "MaxResults", "Schedules");
