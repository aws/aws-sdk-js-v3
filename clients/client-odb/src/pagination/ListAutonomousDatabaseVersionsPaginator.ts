// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListAutonomousDatabaseVersionsCommand,
  ListAutonomousDatabaseVersionsCommandInput,
  ListAutonomousDatabaseVersionsCommandOutput,
} from "../commands/ListAutonomousDatabaseVersionsCommand";
import { OdbClient } from "../OdbClient";
import type { OdbPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListAutonomousDatabaseVersions: (
  config: OdbPaginationConfiguration,
  input: ListAutonomousDatabaseVersionsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListAutonomousDatabaseVersionsCommandOutput, NonNullable<ListAutonomousDatabaseVersionsCommandOutput["autonomousDatabaseVersions"]>[number]> = createPaginator<
  OdbPaginationConfiguration,
  ListAutonomousDatabaseVersionsCommandInput,
  ListAutonomousDatabaseVersionsCommandOutput,
  NonNullable<ListAutonomousDatabaseVersionsCommandOutput["autonomousDatabaseVersions"]>[number]
>(OdbClient, ListAutonomousDatabaseVersionsCommand, "nextToken", "nextToken", "maxResults", "autonomousDatabaseVersions");
