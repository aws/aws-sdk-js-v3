// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListAutonomousDatabaseRefreshableClonesCommand,
  ListAutonomousDatabaseRefreshableClonesCommandInput,
  ListAutonomousDatabaseRefreshableClonesCommandOutput,
} from "../commands/ListAutonomousDatabaseRefreshableClonesCommand";
import { OdbClient } from "../OdbClient";
import type { OdbPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListAutonomousDatabaseRefreshableClones: (
  config: OdbPaginationConfiguration,
  input: ListAutonomousDatabaseRefreshableClonesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListAutonomousDatabaseRefreshableClonesCommandOutput, NonNullable<ListAutonomousDatabaseRefreshableClonesCommandOutput["autonomousDatabaseRefreshableClones"]>[number]> = createPaginator<
  OdbPaginationConfiguration,
  ListAutonomousDatabaseRefreshableClonesCommandInput,
  ListAutonomousDatabaseRefreshableClonesCommandOutput,
  NonNullable<ListAutonomousDatabaseRefreshableClonesCommandOutput["autonomousDatabaseRefreshableClones"]>[number]
>(OdbClient, ListAutonomousDatabaseRefreshableClonesCommand, "nextToken", "nextToken", "maxResults", "autonomousDatabaseRefreshableClones");
