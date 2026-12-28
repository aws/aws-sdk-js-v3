// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListAutonomousDatabaseClonesCommand,
  ListAutonomousDatabaseClonesCommandInput,
  ListAutonomousDatabaseClonesCommandOutput,
} from "../commands/ListAutonomousDatabaseClonesCommand";
import { OdbClient } from "../OdbClient";
import type { OdbPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListAutonomousDatabaseClones: (
  config: OdbPaginationConfiguration,
  input: ListAutonomousDatabaseClonesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListAutonomousDatabaseClonesCommandOutput, NonNullable<ListAutonomousDatabaseClonesCommandOutput["autonomousDatabaseClones"]>[number]> = createPaginator<
  OdbPaginationConfiguration,
  ListAutonomousDatabaseClonesCommandInput,
  ListAutonomousDatabaseClonesCommandOutput,
  NonNullable<ListAutonomousDatabaseClonesCommandOutput["autonomousDatabaseClones"]>[number]
>(OdbClient, ListAutonomousDatabaseClonesCommand, "nextToken", "nextToken", "maxResults", "autonomousDatabaseClones");
