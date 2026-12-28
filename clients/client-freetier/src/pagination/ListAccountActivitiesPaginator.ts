// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListAccountActivitiesCommand,
  ListAccountActivitiesCommandInput,
  ListAccountActivitiesCommandOutput,
} from "../commands/ListAccountActivitiesCommand";
import { FreeTierClient } from "../FreeTierClient";
import type { FreeTierPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListAccountActivities: (
  config: FreeTierPaginationConfiguration,
  input: ListAccountActivitiesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListAccountActivitiesCommandOutput, NonNullable<ListAccountActivitiesCommandOutput["activities"]>[number]> = createPaginator<
  FreeTierPaginationConfiguration,
  ListAccountActivitiesCommandInput,
  ListAccountActivitiesCommandOutput,
  NonNullable<ListAccountActivitiesCommandOutput["activities"]>[number]
>(FreeTierClient, ListAccountActivitiesCommand, "nextToken", "nextToken", "maxResults", "activities");
