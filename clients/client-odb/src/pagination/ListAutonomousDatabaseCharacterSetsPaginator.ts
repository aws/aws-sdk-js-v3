// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListAutonomousDatabaseCharacterSetsCommand,
  ListAutonomousDatabaseCharacterSetsCommandInput,
  ListAutonomousDatabaseCharacterSetsCommandOutput,
} from "../commands/ListAutonomousDatabaseCharacterSetsCommand";
import { OdbClient } from "../OdbClient";
import type { OdbPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListAutonomousDatabaseCharacterSets: (
  config: OdbPaginationConfiguration,
  input: ListAutonomousDatabaseCharacterSetsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListAutonomousDatabaseCharacterSetsCommandOutput, NonNullable<ListAutonomousDatabaseCharacterSetsCommandOutput["autonomousDatabaseCharacterSets"]>[number]> = createPaginator<
  OdbPaginationConfiguration,
  ListAutonomousDatabaseCharacterSetsCommandInput,
  ListAutonomousDatabaseCharacterSetsCommandOutput,
  NonNullable<ListAutonomousDatabaseCharacterSetsCommandOutput["autonomousDatabaseCharacterSets"]>[number]
>(OdbClient, ListAutonomousDatabaseCharacterSetsCommand, "nextToken", "nextToken", "maxResults", "autonomousDatabaseCharacterSets");
