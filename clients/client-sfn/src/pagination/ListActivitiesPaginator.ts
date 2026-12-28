// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListActivitiesCommand,
  ListActivitiesCommandInput,
  ListActivitiesCommandOutput,
} from "../commands/ListActivitiesCommand";
import { SFNClient } from "../SFNClient";
import type { SFNPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListActivities: (
  config: SFNPaginationConfiguration,
  input: ListActivitiesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListActivitiesCommandOutput, NonNullable<ListActivitiesCommandOutput["activities"]>[number]> = createPaginator<
  SFNPaginationConfiguration,
  ListActivitiesCommandInput,
  ListActivitiesCommandOutput,
  NonNullable<ListActivitiesCommandOutput["activities"]>[number]
>(SFNClient, ListActivitiesCommand, "nextToken", "nextToken", "maxResults", "activities");
